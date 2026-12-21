"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Bell, CalendarDays, Clock3 } from "lucide-react";

import styles from "./Header.module.css";

const pageTitles: Record<string, { title: string; description: string }> = {
  "/": {
    title: "داشبورد",
    description: "نمای کلی وضعیت پارکینگ هوشمند",
  },
  "/history": {
    title: "تاریخچه",
    description: "مشاهده سوابق و تغییرات جایگاه‌های پارکینگ",
  },
  "/analytics": {
    title: "تحلیل و آمار",
    description: "گزارش‌ها و تحلیل عملکرد پارکینگ",
  },
  "/settings": {
    title: "تنظیمات",
    description: "مدیریت تنظیمات سیستم",
  },
};

export default function Header() {
  const pathname = usePathname();

  const [currentTime, setCurrentTime] = useState<Date | null>(null);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(new Date());
    };

    updateTime();

    const timer = setInterval(updateTime, 1000);

    return () => clearInterval(timer);
  }, []);

  const page = pageTitles[pathname] ??
    Object.entries(pageTitles).find(
      ([path]) => path !== "/" && pathname.startsWith(`${path}/`),
    )?.[1] ?? {
      title: "داشبورد",
      description: "نمای کلی وضعیت پارکینگ هوشمند",
    };

  return (
    <header className={styles.header}>
      <div className={styles.pageInfo}>
        <h1>{page.title}</h1>
        <p>{page.description}</p>
      </div>

      <div className={styles.headerActions}>
        <div className={styles.dateTime}>
          {currentTime && (
            <>
              <div className={styles.infoItem}>
                <CalendarDays size={17} />
                <span>
                  {new Intl.DateTimeFormat("fa-IR", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    weekday: "long",
                  }).format(currentTime)}
                </span>
              </div>

              <div className={styles.infoItem}>
                <Clock3 size={17} />
                <span dir="ltr">
                  {new Intl.DateTimeFormat("fa-IR", {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                  }).format(currentTime)}
                </span>
              </div>
            </>
          )}
        </div>

        <div className={styles.notificationWrapper}>
          <button
            type="button"
            className={styles.notificationButton}
            onClick={() => setShowNotifications((prev) => !prev)}
            aria-label="اعلان‌ها"
            aria-expanded={showNotifications}
          >
            <Bell size={21} />
            <span className={styles.notificationDot} />
          </button>

          {showNotifications && (
            <div className={styles.notificationPanel}>
              <div className={styles.notificationHeader}>
                <h3>اعلان‌ها</h3>
                <span>۰ اعلان جدید</span>
              </div>

              <div className={styles.emptyNotifications}>
                <Bell size={28} />
                <p>اعلان جدیدی وجود ندارد</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
