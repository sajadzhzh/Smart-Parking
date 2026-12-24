
import type { AnalyticsOverview } from "@/types/analytics";

import styles from "../Analytics.module.css";

type Props = {
  data: AnalyticsOverview | null;
  loading: boolean;
};

export default function OccupancyRate({
  data,
  loading,
}: Props) {
  const rate = data?.occupancy_event_rate ?? 0;

  return (
    <section className={styles.rateCard}>
      <div className={styles.rateHeader}>
        <span>
          نسبت رویدادهای اشغال به کل رویدادها
        </span>

        <strong>
          {loading
            ? "..."
            : `${rate.toLocaleString("fa-IR")}%`}
        </strong>
      </div>

      <div className={styles.progressTrack}>
        <div
          className={styles.progressValue}
          style={{
            width: `${Math.min(rate, 100)}%`,
          }}
        />
      </div>
    </section>
  );
}
