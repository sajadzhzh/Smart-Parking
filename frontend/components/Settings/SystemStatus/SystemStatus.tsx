
"use client";

import { useCallback, useEffect, useState } from "react";

import {
  Activity,
  RefreshCw,
  Server,
  Radio,
  Clock3,
  CheckCircle2,
  AlertTriangle,
  CircleHelp,
} from "lucide-react";

import styles from "../Settings.module.css";

const API_URL = "http://127.0.0.1:8000";

type ParkingSlot = {
  parking_id: number;
  distance: number | null;
  status: string;
};

type ParkingRecord = {
  id: number;
  parking_id: number;
  status: string;
  created_at: string;
};

type ApiStatus = "checking" | "online" | "offline";

type SensorStatus = "online" | "error" | "unknown";

type SystemState = {
  api: ApiStatus;
  lastActivity: string | null;
  slots: ParkingSlot[];
  lastChecked: Date | null;
};

const initialState: SystemState = {
  api: "checking",
  lastActivity: null,
  slots: [],
  lastChecked: null,
};

function getSensorStatus(status: string): SensorStatus {
  switch (status.toUpperCase()) {
    case "OCCUPIED":
    case "AVAILABLE":
      return "online";

    case "ERROR":
      return "error";

    default:
      return "unknown";
  }
}

function getStatusLabel(status: SensorStatus) {
  switch (status) {
    case "online":
      return "فعال";

    case "error":
      return "خطای سنسور";

    default:
      return "نامشخص";
  }
}

function formatDate(value: string | null) {
  if (!value) return "اطلاعاتی ثبت نشده";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "نامشخص";
  }

  return date.toLocaleString("fa-IR", {
    dateStyle: "long",
    timeStyle: "short",
  });
}

export default function SystemStatus() {
  const [system, setSystem] = useState<SystemState>(initialState);
  const [loading, setLoading] = useState(true);

  const checkSystem = useCallback(async () => {
    setLoading(true);

    const [healthResult, slotsResult, recordsResult] =
      await Promise.allSettled([
        fetch(`${API_URL}/`, {
          cache: "no-store",
        }),
        fetch(`${API_URL}/parking/slots`, {
          cache: "no-store",
        }),
        fetch(`${API_URL}/parking/records/?limit=1&offset=0`, {
          cache: "no-store",
        }),
      ]);

    let api: ApiStatus = "offline";
    let slots: ParkingSlot[] = [];
    let lastActivity: string | null = null;

    if (
      healthResult.status === "fulfilled" &&
      healthResult.value.ok
    ) {
      api = "online";
    }

    if (
      slotsResult.status === "fulfilled" &&
      slotsResult.value.ok
    ) {
      try {
        const result = await slotsResult.value.json();

        slots = Array.isArray(result)
          ? result
          : Array.isArray(result.slots)
            ? result.slots
            : [];
      } catch {
        slots = [];
      }
    }

    if (
      recordsResult.status === "fulfilled" &&
      recordsResult.value.ok
    ) {
      try {
        const result = await recordsResult.value.json();

        const records: ParkingRecord[] = Array.isArray(result)
          ? result
          : result.items ?? [];

        lastActivity = records[0]?.created_at ?? null;
      } catch {
        lastActivity = null;
      }
    }

    setSystem({
      api,
      slots,
      lastActivity,
      lastChecked: new Date(),
    });

    setLoading(false);
  }, []);

  useEffect(() => {
    checkSystem();

    const interval = setInterval(checkSystem, 15000);

    return () => clearInterval(interval);
  }, [checkSystem]);

  const onlineCount = system.slots.filter(
    (slot) => getSensorStatus(slot.status) === "online"
  ).length;

  const errorCount = system.slots.filter(
    (slot) => getSensorStatus(slot.status) === "error"
  ).length;

  const getApiLabel = () => {
    if (system.api === "checking") return "در حال بررسی";
    if (system.api === "online") return "متصل";
    return "قطع ارتباط";
  };

  return (
    <section className={styles.card}>
      <div className={styles.sectionHeader}>
        <div>
          <h2>وضعیت سیستم</h2>
          <p>وضعیت ارتباط و عملکرد اجزای سیستم</p>
        </div>

        <button
          type="button"
          className={styles.refreshButton}
          onClick={checkSystem}
          disabled={loading}
          title="بررسی مجدد"
        >
          <RefreshCw
            size={18}
            className={loading ? styles.spinning : ""}
          />
        </button>
      </div>

      <div className={styles.systemOverview}>
        <div className={styles.systemItem}>
          <div className={styles.systemIcon}>
            <Server size={20} />
          </div>

          <div className={styles.systemContent}>
            <span>سرویس API</span>

            <strong
              className={
                system.api === "online"
                  ? styles.textSuccess
                  : system.api === "offline"
                    ? styles.textDanger
                    : styles.textWarning
              }
            >
              {getApiLabel()}
            </strong>
          </div>

          <div
            className={`${styles.statusDot} ${
              system.api === "online"
                ? styles.dotSuccess
                : system.api === "offline"
                  ? styles.dotDanger
                  : styles.dotWarning
            }`}
          />
        </div>

        <div className={styles.systemItem}>
          <div className={styles.systemIcon}>
            <Radio size={20} />
          </div>

          <div className={styles.systemContent}>
            <span>سنسورهای فعال</span>
            <strong className={styles.textSuccess}>
              {loading
                ? "..."
                : `${onlineCount.toLocaleString("fa-IR")} از ${system.slots.length.toLocaleString("fa-IR")}`}
            </strong>
          </div>
        </div>

        <div className={styles.systemItem}>
          <div className={styles.systemIcon}>
            <AlertTriangle size={20} />
          </div>

          <div className={styles.systemContent}>
            <span>خطای سنسورها</span>
            <strong
              className={
                errorCount > 0
                  ? styles.textDanger
                  : styles.textSuccess
              }
            >
              {loading
                ? "..."
                : errorCount.toLocaleString("fa-IR")}
            </strong>
          </div>
        </div>

        <div className={styles.systemItem}>
          <div className={styles.systemIcon}>
            <Clock3 size={20} />
          </div>

          <div className={styles.systemContent}>
            <span>آخرین رویداد ثبت‌شده</span>
            <strong className={styles.lastActivity}>
              {loading
                ? "در حال دریافت..."
                : formatDate(system.lastActivity)}
            </strong>
          </div>
        </div>
      </div>

      <div className={styles.sensorSection}>
        <div className={styles.sensorHeader}>
          <h3>وضعیت جایگاه‌ها و سنسورها</h3>

          <span>
            {system.slots.length.toLocaleString("fa-IR")} جایگاه
          </span>
        </div>

        {loading ? (
          <div className={styles.emptyState}>
            در حال دریافت اطلاعات...
          </div>
        ) : system.slots.length === 0 ? (
          <div className={styles.emptyState}>
            <CircleHelp size={20} />
            اطلاعاتی از جایگاه‌ها دریافت نشد.
          </div>
        ) : (
          <div className={styles.sensorGrid}>
            {system.slots
              .slice()
              .sort((a, b) => a.parking_id - b.parking_id)
              .map((slot) => {
                const status = getSensorStatus(slot.status);

                return (
                  <div
                    className={styles.sensorItem}
                    key={slot.parking_id}
                  >
                    <div className={styles.sensorItemTop}>
                      <span>
                        جایگاه {slot.parking_id.toLocaleString("fa-IR")}
                      </span>

                      {status === "online" ? (
                        <CheckCircle2
                          size={18}
                          className={styles.textSuccess}
                        />
                      ) : (
                        <AlertTriangle
                          size={18}
                          className={
                            status === "error"
                              ? styles.textDanger
                              : styles.textWarning
                          }
                        />
                      )}
                    </div>

                    <strong
                      className={
                        status === "online"
                          ? styles.textSuccess
                          : status === "error"
                            ? styles.textDanger
                            : styles.textWarning
                      }
                    >
                      {getStatusLabel(status)}
                    </strong>

                    <span className={styles.distance}>
                      فاصله: {slot.distance ?? "-"}
                      {slot.distance != null ? " cm" : ""}
                    </span>
                  </div>
                );
              })}
          </div>
        )}
      </div>

      <div className={styles.lastCheck}>
        آخرین بررسی:
        {" "}
        {system.lastChecked
          ? system.lastChecked.toLocaleTimeString("fa-IR")
          : "در انتظار بررسی"}
      </div>
    </section>
  );
}
