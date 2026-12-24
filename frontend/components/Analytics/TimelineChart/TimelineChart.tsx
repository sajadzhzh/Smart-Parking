
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import type { AnalyticsTimelineItem } from "@/types/analytics";

import styles from "../Analytics.module.css";

type Props = {
  data: AnalyticsTimelineItem[];
  loading: boolean;
};

export default function TimelineChart({
  data,
  loading,
}: Props) {
  const chartData = data.map((item) => ({
    ...item,
    date: new Date(`${item.date}T00:00:00`).toLocaleDateString(
      "fa-IR",
      {
        month: "short",
        day: "numeric",
      }
    ),
  }));

  return (
    <section className={styles.chartCard}>
      <div className={styles.cardHeader}>
        <h2>روند فعالیت روزانه</h2>
        <span>تعداد رویدادها</span>
      </div>

      <div className={styles.chartWrapper}>
        {loading ? (
          <div className={styles.chartLoading}>
            در حال دریافت اطلاعات...
          </div>
        ) : chartData.length === 0 ? (
          <div className={styles.chartLoading}>
            داده‌ای برای نمایش وجود ندارد.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={chartData}
              margin={{
                top: 10,
                right: 10,
                left: -15,
                bottom: 5,
              }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#293548"
              />

              <XAxis
                dataKey="date"
                stroke="#9CA3AF"
                tick={{ fontSize: 11 }}
              />

              <YAxis
                stroke="#9CA3AF"
                tick={{ fontSize: 11 }}
                allowDecimals={false}
              />

              <Tooltip
                contentStyle={{
                  background: "#1F2937",
                  border: "1px solid #293548",
                  borderRadius: "10px",
                  color: "#F9FAFB",
                  fontFamily: "inherit",
                }}
              />

              <Legend />

              <Line
                type="monotone"
                dataKey="occupied"
                name="اشغال"
                stroke="#22C55E"
                strokeWidth={3}
                dot={{ r: 4 }}
              />

              <Line
                type="monotone"
                dataKey="available"
                name="آزاد"
                stroke="#06B6D4"
                strokeWidth={3}
                dot={{ r: 4 }}
              />

              <Line
                type="monotone"
                dataKey="error"
                name="خطا"
                stroke="#EF4444"
                strokeWidth={2}
                dot={{ r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  );
}
