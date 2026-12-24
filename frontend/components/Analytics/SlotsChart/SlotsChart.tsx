
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import type { AnalyticsSlot } from "@/types/analytics";

import styles from "../Analytics.module.css";

type Props = {
  data: AnalyticsSlot[];
  loading: boolean;
};

export default function SlotsChart({
  data,
  loading,
}: Props) {
  return (
    <section className={styles.chartCard}>
      <div className={styles.cardHeader}>
        <h2>مقایسه جایگاه‌ها</h2>
        <span>بر اساس تعداد رویداد</span>
      </div>

      <div className={styles.chartWrapper}>
        {loading ? (
          <div className={styles.chartLoading}>
            در حال دریافت اطلاعات...
          </div>
        ) : data.length === 0 ? (
          <div className={styles.chartLoading}>
            داده‌ای برای نمایش وجود ندارد.
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{
                top: 10,
                right: 0,
                left: -15,
                bottom: 5,
              }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#293548"
              />

              <XAxis
                dataKey="parking_id"
                stroke="#9CA3AF"
                tickFormatter={(value) => `جایگاه ${value}`}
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
                labelFormatter={(value) => `جایگاه ${value}`}
              />

              <Legend />

              <Bar
                dataKey="occupied_events"
                name="اشغال"
                fill="#22C55E"
                radius={[5, 5, 0, 0]}
              />

              <Bar
                dataKey="available_events"
                name="آزاد"
                fill="#06B6D4"
                radius={[5, 5, 0, 0]}
              />

              <Bar
                dataKey="error_events"
                name="خطا"
                fill="#EF4444"
                radius={[5, 5, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </section>
  );
}
