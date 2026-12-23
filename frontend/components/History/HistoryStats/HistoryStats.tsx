
import {
  Activity,
  CarFront,
  Car,
  AlertTriangle,
} from "lucide-react";

import styles from "./HistoryStats.module.css";

export type HistoryRecord = {
  id: number;
  parking_id: number;
  distance: number;
  status: "OCCUPIED" | "AVAILABLE" | "ERROR";
  created_at: string;
};

type HistoryStatsProps = {
  records: HistoryRecord[];
};

export default function HistoryStats({
  records,
}: HistoryStatsProps) {
  const total = records.length;

  const occupied = records.filter(
    (record) => record.status === "OCCUPIED"
  ).length;

  const available = records.filter(
    (record) => record.status === "AVAILABLE"
  ).length;

  const errors = records.filter(
    (record) => record.status === "ERROR"
  ).length;

  const stats = [
    {
      title: "کل رویدادها",
      value: total,
      description: "تمام رویدادهای ثبت‌شده",
      icon: Activity,
      color: "blue",
    },
    {
      title: "ورود خودرو",
      value: occupied,
      description: "رویدادهای اشغال جایگاه",
      icon: CarFront,
      color: "red",
    },
    {
      title: "خروج خودرو",
      value: available,
      description: "رویدادهای آزاد شدن جایگاه",
      icon: Car,
      color: "green",
    },
    {
      title: "خطاهای سنسور",
      value: errors,
      description: "رویدادهای دارای خطا",
      icon: AlertTriangle,
      color: "orange",
    },
  ];

  return (
    <section className={styles.container}>
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div className={styles.card} key={stat.title}>
            <div className={styles.cardTop}>
              <div
                className={`${styles.iconWrapper} ${styles[stat.color]}`}
              >
                <Icon size={21} />
              </div>

              <span className={styles.label}>{stat.title}</span>
            </div>

            <div className={styles.value}>{stat.value}</div>

            <p className={styles.description}>
              {stat.description}
            </p>
          </div>
        );
      })}
    </section>
  );
}
