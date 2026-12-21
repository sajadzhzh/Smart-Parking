import {
  CarFront,
  Car,
  CircleCheck,
  AlertTriangle,
} from "lucide-react";

import styles from "./StatsCards.module.css";

export type ParkingSlotData = {
  parking_id: number;
  distance: number;
  status: string;
};

type StatsCardsProps = {
  slots: ParkingSlotData[];
};

export default function StatsCards({ slots }: StatsCardsProps) {
  const occupied = slots.filter(
    (slot) => slot.status.toLowerCase() === "occupied"
  ).length;

  const available = slots.filter(
    (slot) => slot.status.toLowerCase() === "available"
  ).length;

  const errors = slots.filter(
    (slot) => slot.status.toLowerCase() === "error"
  ).length;

  const stats = [
    {
      title: "ظرفیت کل پارکینگ",
      value: slots.length,
      description: "تعداد کل جایگاه‌ها",
      icon: CarFront,
      color: "blue",
    },
    {
      title: "جایگاه‌های اشغال‌شده",
      value: occupied,
      description: "خودروهای حاضر در پارکینگ",
      icon: Car,
      color: "danger",
    },
    {
      title: "جایگاه‌های آزاد",
      value: available,
      description: "آماده پذیرش خودرو",
      icon: CircleCheck,
      color: "success",
    },
    {
      title: "جایگاه‌های دارای خطا",
      value: errors,
      description: "نیازمند بررسی سنسور",
      icon: AlertTriangle,
      color: "warning",
    },
  ] as const;

  return (
    <section className={styles.statsGrid}>
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <article
            key={stat.title}
            className={`${styles.statCard} ${styles[stat.color]}`}
          >
            <div className={styles.cardTop}>
              <div className={styles.iconWrapper}>
                <Icon size={23} />
              </div>

              <span className={styles.cardTitle}>{stat.title}</span>
            </div>

            <div className={styles.cardBottom}>
              <strong className={styles.value}>
                {stat.value.toLocaleString("fa-IR")}
              </strong>

              <span className={styles.description}>
                {stat.description}
              </span>
            </div>
          </article>
        );
      })}
    </section>
  );
}