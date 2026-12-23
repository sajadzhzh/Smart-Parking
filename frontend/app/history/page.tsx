
"use client";

import { useCallback, useEffect, useState } from "react";

import HistoryStats, {
  type HistoryRecord,
} from "@/components/History/HistoryStats/HistoryStats";

import HistoryFilters, {
  type HistoryFilterValues,
} from "@/components/History/HistoryFilters/HistoryFilters";

import HistoryTable from "@/components/History/HistoryTable/HistoryTable";

const LIMIT = 10;
const API_URL = "http://127.0.0.1:8000";

type HistoryResponse = {
  items: HistoryRecord[];
  has_next: boolean;
  limit: number;
  offset: number;
};

const initialFilters: HistoryFilterValues = {
  parkingId: "all",
  status: "all",
  startDate: "",
  endDate: "",
};

export default function HistoryPage() {
  const [records, setRecords] = useState<HistoryRecord[]>([]);
  const [filters, setFilters] =
    useState<HistoryFilterValues>(initialFilters);

  const [offset, setOffset] = useState(0);
  const [hasNext, setHasNext] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRecords = useCallback(
    async (
      newOffset: number,
      activeFilters: HistoryFilterValues
    ) => {
      try {
        setLoading(true);
        setError(null);

        const params = new URLSearchParams({
          limit: LIMIT.toString(),
          offset: newOffset.toString(),
        });

        if (activeFilters.parkingId !== "all") {
          params.set("parking_id", activeFilters.parkingId);
        }

        if (activeFilters.status !== "all") {
          params.set("status", activeFilters.status);
        }

        if (activeFilters.startDate) {
          params.set("start_date", activeFilters.startDate);
        }

        if (activeFilters.endDate) {
          params.set("end_date", activeFilters.endDate);
        }

        const response = await fetch(
          `${API_URL}/parking/records/?${params.toString()}`
        );

        if (!response.ok) {
          throw new Error("دریافت اطلاعات تاریخچه ناموفق بود.");
        }

        const data: HistoryResponse = await response.json();

        setRecords(data.items);
        setHasNext(data.has_next);
        setOffset(newOffset);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "خطای نامشخصی رخ داده است."
        );
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    fetchRecords(0, initialFilters);
  }, [fetchRecords]);

  const handlePageChange = (newOffset: number) => {
    if (newOffset < 0 || loading) return;

    fetchRecords(newOffset, filters);
  };

  const handleFilter = (newFilters: HistoryFilterValues) => {
    setFilters(newFilters);
    setOffset(0);
    fetchRecords(0, newFilters);
  };

  return (
    <div>
      <HistoryStats records={records} />

      <HistoryFilters onFilter={handleFilter} />

      {error ? (
        <div>
          <p>{error}</p>

          <button
            type="button"
            onClick={() => fetchRecords(offset, filters)}
          >
            تلاش مجدد
          </button>
        </div>
      ) : (
        <HistoryTable
          records={records}
          loading={loading}
          offset={offset}
          limit={LIMIT}
          hasNext={hasNext}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
}
