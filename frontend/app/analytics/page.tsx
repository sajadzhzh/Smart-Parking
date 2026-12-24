
"use client";

import { RefreshCw, AlertTriangle } from "lucide-react";

import useAnalytics from "@/hooks/useAnalytics";

import AnalyticsFilters from "@/components/Analytics/AnalyticsFilters/AnalyticsFilters";
import AnalyticsStats from "@/components/Analytics/AnalyticsStats/AnalyticsStats";
import OccupancyRate from "@/components/Analytics/OccupancyRate/OccupancyRate";
import TimelineChart from "@/components/Analytics/TimelineChart/TimelineChart";
import SlotsChart from "@/components/Analytics/SlotsChart/SlotsChart";
import SlotsTable from "@/components/Analytics/SlotsTable/SlotsTable";

import type { AnalyticsDateRange } from "@/types/analytics";

import styles from "@/components/Analytics/Analytics.module.css";

export default function AnalyticsPage() {
  const {
    overview,
    slots,
    timeline,
    loading,
    error,
    fetchAnalytics,
  } = useAnalytics();

  const handleFilter = (range: AnalyticsDateRange) => {
    fetchAnalytics(range);
  };

  const handleRefresh = () => {
    fetchAnalytics({
      start: null,
      end: null,
    });
  };

  return (
    <div className={styles.container}>
      <div className={styles.pageHeader}>
        <div>
          <h1>تحلیل و آمار</h1>
          <p>
            بررسی عملکرد و وضعیت آماری پارکینگ
          </p>
        </div>

        <button
          type="button"
          className={styles.refreshButton}
          onClick={handleRefresh}
          disabled={loading}
        >
          <RefreshCw size={17} />
          بروزرسانی
        </button>
      </div>

      <AnalyticsFilters
        loading={loading}
        onFilter={handleFilter}
      />

      {error && (
        <div className={styles.errorBox}>
          <AlertTriangle size={18} />

          <span>{error}</span>

          <button
            type="button"
            onClick={handleRefresh}
          >
            تلاش مجدد
          </button>
        </div>
      )}

      <AnalyticsStats
        data={overview}
        loading={loading}
      />

      <OccupancyRate
        data={overview}
        loading={loading}
      />

      <section className={styles.chartsGrid}>
        <TimelineChart
          data={timeline}
          loading={loading}
        />

        <SlotsChart
          data={slots}
          loading={loading}
        />
      </section>

      <SlotsTable
        data={slots}
        loading={loading}
      />
    </div>
  );
}
