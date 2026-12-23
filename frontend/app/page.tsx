
"use client";

import { useCallback, useEffect, useState } from "react";

import StatsCards, {
  type ParkingSlotData,
} from "@/components/Dashboard/StatsCards/StatsCards";

import ParkingTwin from "@/components/Dashboard/ParkingTwin/ParkingTwin";

import RecentActivity, {
  type ActivityItem,
} from "@/components/Dashboard/RecentActivity/RecentActivity";

const API_URL = "http://127.0.0.1:8000";
const WS_URL = "ws://127.0.0.1:8000/ws/parking";

type HistoryRecord = {
  id: number;
  parking_id: number;
  distance: number;
  status: "OCCUPIED" | "AVAILABLE" | "ERROR";
  created_at: string;
};

type HistoryResponse = {
  items: HistoryRecord[];
  has_next: boolean;
  limit: number;
  offset: number;
};

type ParkingMessage = {
  parking_id: number;
  distance: number;
  status: string;
};

const formatTime = (date: string) => {
  return new Date(date).toLocaleTimeString("fa-IR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
};

export default function DashboardPage() {
  const [slots, setSlots] = useState<ParkingSlotData[]>([]);
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // دریافت وضعیت فعلی جایگاه‌ها
  const fetchSlots = useCallback(async () => {
    const response = await fetch(`${API_URL}/parking/slots`);

    if (!response.ok) {
      throw new Error("دریافت وضعیت جایگاه‌ها ناموفق بود.");
    }

    const data: ParkingSlotData[] = await response.json();

    setSlots(data);
  }, []);

  // دریافت فعالیت‌های اخیر
  const fetchActivities = useCallback(async () => {
    const response = await fetch(
      `${API_URL}/parking/records/?limit=5&offset=0`
    );

    if (!response.ok) {
      throw new Error("دریافت فعالیت‌های اخیر ناموفق بود.");
    }

    const data: HistoryResponse = await response.json();

    const formattedActivities: ActivityItem[] = data.items.map(
      (record) => ({
        id: record.id,
        parking_id: record.parking_id,
        type: record.status,
        time: formatTime(record.created_at),
      })
    );

    setActivities(formattedActivities);
  }, []);

  // دریافت اطلاعات اولیه داشبورد
  useEffect(() => {
    let cancelled = false;

    const loadDashboard = async () => {
      try {
        setLoading(true);
        setError(null);

        const [slotsResponse, activitiesResponse] = await Promise.all([
          fetch(`${API_URL}/parking/slots`),
          fetch(`${API_URL}/parking/records/?limit=5&offset=0`),
        ]);

        if (!slotsResponse.ok || !activitiesResponse.ok) {
          throw new Error("دریافت اطلاعات داشبورد ناموفق بود.");
        }

        const slotsData: ParkingSlotData[] =
          await slotsResponse.json();

        const activitiesData: HistoryResponse =
          await activitiesResponse.json();

        if (cancelled) return;

        setSlots(slotsData);

        setActivities(
          activitiesData.items.map((record) => ({
            id: record.id,
            parking_id: record.parking_id,
            type: record.status,
            time: formatTime(record.created_at),
          }))
        );
      } catch (err) {
        if (cancelled) return;

        setError(
          err instanceof Error
            ? err.message
            : "خطای نامشخصی رخ داده است."
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadDashboard();

    return () => {
      cancelled = true;
    };
  }, []);

  // اتصال WebSocket
  useEffect(() => {
    let socket: WebSocket | null = null;
    let reconnectTimer: ReturnType<typeof setTimeout> | undefined;
    let shouldReconnect = true;
    let cleanedUp = false;

    const connect = () => {
      if (cleanedUp) return;

      const currentSocket = new WebSocket(WS_URL);
      socket = currentSocket;

      currentSocket.onopen = () => {
        if (cleanedUp) {
          currentSocket.close();
          return;
        }

        console.log("WebSocket Connected!");
      };

      currentSocket.onmessage = (event) => {
        if (cleanedUp) return;

        try {
          const data: ParkingMessage = JSON.parse(event.data);

          const normalizedStatus = data.status.toUpperCase();

          if (
            !["OCCUPIED", "AVAILABLE", "ERROR"].includes(
              normalizedStatus
            )
          ) {
            return;
          }

          const updatedSlot: ParkingSlotData = {
            parking_id: data.parking_id,
            distance: data.distance,
            status: normalizedStatus as ParkingSlotData["status"],
          };

          setSlots((prev) => {
            const exists = prev.some(
              (slot) => slot.parking_id === data.parking_id
            );

            if (exists) {
              return prev.map((slot) =>
                slot.parking_id === data.parking_id
                  ? updatedSlot
                  : slot
              );
            }

            return [...prev, updatedSlot].sort(
              (a, b) => a.parking_id - b.parking_id
            );
          });

          const newActivity: ActivityItem = {
            id: Date.now(),
            parking_id: data.parking_id,
            type: normalizedStatus as ActivityItem["type"],
            time: formatTime(new Date().toISOString()),
          };

          setActivities((prev) =>
            [newActivity, ...prev].slice(0, 5)
          );
        } catch (err) {
          console.error("Invalid WebSocket message:", err);
        }
      };

      // خطای اتصال در رویداد close مدیریت می‌شود.
      currentSocket.onerror = () => {};

      currentSocket.onclose = () => {
        if (shouldReconnect && !cleanedUp) {
          reconnectTimer = setTimeout(connect, 3000);
        }
      };
    };

    connect();

    return () => {
      cleanedUp = true;
      shouldReconnect = false;

      if (reconnectTimer) {
        clearTimeout(reconnectTimer);
      }

      if (socket?.readyState === WebSocket.OPEN) {
        socket.close();
      }
    };
  }, []);

  if (loading) {
    return (
      <div>
        در حال دریافت اطلاعات داشبورد...
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <p>{error}</p>

        <button
          type="button"
          onClick={() => window.location.reload()}
        >
          تلاش مجدد
        </button>
      </div>
    );
  }

  return (
    <div>
      <StatsCards slots={slots} />

      <ParkingTwin slots={slots} />

      <RecentActivity activities={activities} />
    </div>
  );
}
