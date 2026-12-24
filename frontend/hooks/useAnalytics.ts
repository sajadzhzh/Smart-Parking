
import { useCallback, useEffect, useRef, useState } from "react";

import type {
  AnalyticsData,
  AnalyticsDateRange,
  AnalyticsOverview,
  AnalyticsSlotsResponse,
  AnalyticsTimelineResponse,
} from "@/types/analytics";

import gregorian from "react-date-object/calendars/gregorian";

const API_URL = "http://127.0.0.1:8000";

const initialData: AnalyticsData = {
  overview: null,
  slots: [],
  timeline: [],
};

const toApiDate = (
  date: NonNullable<AnalyticsDateRange["start"]>,
  isEndDate = false
) => {
  const gregorianDate = date
    .convert(gregorian)
    .format("YYYY-MM-DD");

  const time = isEndDate ? "23:59:59.999" : "00:00:00";

  return `${gregorianDate}T${time}+03:30`;
};

export default function useAnalytics() {
  const [data, setData] = useState<AnalyticsData>(initialData);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const controllerRef = useRef<AbortController | null>(null);

  const fetchAnalytics = useCallback(
    async (range: AnalyticsDateRange) => {
      controllerRef.current?.abort();

      const controller = new AbortController();
      controllerRef.current = controller;

      try {
        setLoading(true);
        setError(null);

        const params = new URLSearchParams();

        if (range.start) {
          params.set("start_date", toApiDate(range.start));
        }

        if (range.end) {
          params.set("end_date", toApiDate(range.end, true));
        }

        const query = params.toString();
        const suffix = query ? `?${query}` : "";

        const [overviewResponse, slotsResponse, timelineResponse] =
          await Promise.all([
            fetch(`${API_URL}/analytics/overview${suffix}`, {
              signal: controller.signal,
            }),
            fetch(`${API_URL}/analytics/slots${suffix}`, {
              signal: controller.signal,
            }),
            fetch(`${API_URL}/analytics/timeline${suffix}`, {
              signal: controller.signal,
            }),
          ]);

        if (
          !overviewResponse.ok ||
          !slotsResponse.ok ||
          !timelineResponse.ok
        ) {
          throw new Error("دریافت اطلاعات تحلیل و آمار ناموفق بود.");
        }

        const overview: AnalyticsOverview =
          await overviewResponse.json();

        const slotsData: AnalyticsSlotsResponse =
          await slotsResponse.json();

        const timelineData: AnalyticsTimelineResponse =
          await timelineResponse.json();

        if (controller.signal.aborted) return;

        setData({
          overview,
          slots: slotsData.slots,
          timeline: timelineData.timeline,
        });
      } catch (err) {
        if (controller.signal.aborted) return;

        setError(
          err instanceof Error
            ? err.message
            : "خطای نامشخصی رخ داده است."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    },
    []
  );

  useEffect(() => {
    fetchAnalytics({
      start: null,
      end: null,
    });

    return () => {
      controllerRef.current?.abort();
    };
  }, [fetchAnalytics]);

  return {
    ...data,
    loading,
    error,
    fetchAnalytics,
  };
}
