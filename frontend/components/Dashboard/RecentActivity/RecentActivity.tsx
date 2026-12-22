
import {
  CarFront,
  Car,
  AlertTriangle,
  Activity,
  Clock,
} from "lucide-react";

import styles from "./RecentActivity.module.css";

export type ActivityItem = {
  id: number;
  parking_id: number;
  type: "OCCUPIED" | "AVAILABLE" | "ERROR";
  time: string;
};

type RecentActivityProps = {
  activities: ActivityItem[];
};

export default function RecentActivity({
  activities,
}: RecentActivityProps) {
  const getActivityInfo = (type: ActivityItem["type"]) => {
    switch (type) {
      case "OCCUPIED":
        return {
          title: "جایگاه اشغال شد",
          description: "یک خودرو در این جایگاه پارک کرد.",
          icon: CarFront,
          color: "occupied",
        };

      case "AVAILABLE":
        return {
          title: "جایگاه آزاد شد",
          description: "خودرو از این جایگاه خارج شد.",
          icon: Car,
          color: "available",
        };

      case "ERROR":
        return {
          title: "خطای سنسور",
          description: "ارتباط یا عملکرد سنسور با مشکل مواجه شد.",
          icon: AlertTriangle,
          color: "error",
        };
    }
  };

  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <div className={styles.titleWrapper}>
          <div className={styles.titleIcon}>
            <Activity size={20} />
          </div>

          <div>
            <h2>فعالیت‌های اخیر</h2>
            <p>آخرین تغییرات وضعیت پارکینگ</p>
          </div>
        </div>

        <span className={styles.count}>
          {activities.length} رویداد
        </span>
      </div>

      {activities.length === 0 ? (
        <div className={styles.empty}>
          <Activity size={32} />
          <p>هنوز فعالیتی ثبت نشده است.</p>
        </div>
      ) : (
        <div className={styles.timeline}>
          {activities.map((activity, index) => {
            const info = getActivityInfo(activity.type);
            const Icon = info.icon;

            return (
              <div className={styles.activity} key={activity.id}>
                <div className={styles.timelineTrack}>
                  <div
                    className={`${styles.activityIcon} ${styles[info.color]}`}
                  >
                    <Icon size={19} />
                  </div>

                  {index !== activities.length - 1 && (
                    <div className={styles.line} />
                  )}
                </div>

                <div className={styles.activityContent}>
                  <div className={styles.activityTop}>
                    <h3>{info.title}</h3>

                    <span className={styles.time}>
                      <Clock size={13} />
                      {activity.time}
                    </span>
                  </div>

                  <p>{info.description}</p>

                  <span className={styles.slot}>
                    جایگاه شماره {activity.parking_id}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
