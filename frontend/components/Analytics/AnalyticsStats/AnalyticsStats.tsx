
import {
  Activity,
  CarFront,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

import type { AnalyticsOverview } from "@/types/analytics";

import styles from "../Analytics.module.css";

type Props = {
  data: AnalyticsOverview | null;
  loading: boolean;
};

export default function AnalyticsStats({
  data,
  loading,
}: Props) {
  const cards = [
    {
      title: "کل رویدادها",
      value: data?.total_events ?? 0,
      icon: Activity,
      color: "primary",
    },
    {
      title: "رویدادهای اشغال",
      value: data?.occupied_events ?? 0,
      icon: CarFront,
      color: "success",
    },
    {
      title: "رویدادهای آزاد",
      value: data?.available_events ?? 0,
      icon: CheckCircle2,
      color: "info",
    },
    {
      title: "خطاهای سنسور",
      value: data?.error_events ?? 0,
      icon: AlertTriangle,
      color: "danger",
    },
  ];

  return (
    <section className={styles.statsGrid}>
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className={`${styles.statCard} ${styles[card.color]}`}
          >
            <div className={styles.statTop}>
              <span>{card.title}</span>

              <div className={styles.statIcon}>
                <Icon size={21} />
              </div>
            </div>

            <strong>
              {loading
                ? "..."
                : card.value.toLocaleString("fa-IR")}
            </strong>
          </div>
        );
      })}
    </section>
  );
}
