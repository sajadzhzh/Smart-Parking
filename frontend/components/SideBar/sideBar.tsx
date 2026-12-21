
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  History,
  ChartNoAxesCombined,
  Settings,
  CarFront,
  Wifi,
} from "lucide-react";

import styles from "./Sidebar.module.css";

const menuItems = [
  {
    title: "داشبورد",
    href: "/",
    icon: LayoutDashboard,
  },
  {
    title: "تاریخچه",
    href: "/history",
    icon: History,
  },
  {
    title: "تحلیل و آمار",
    href: "/analytics",
    icon: ChartNoAxesCombined,
  },
  {
    title: "تنظیمات",
    href: "/settings",
    icon: Settings,
  },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className={styles.sidebar}>
      {/* Brand */}
      <div className={styles.brand}>
        <div className={styles.logo}>
          <CarFront size={28} />
        </div>

        <div className={styles.brandInfo}>
          <h2>Smart Parking</h2>
          <span>سیستم هوشمند پارکینگ</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className={styles.navigation}>
        <span className={styles.sectionTitle}>منوی اصلی</span>

        <div className={styles.menuList}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.menuItem} ${
                  isActive ? styles.active : ""
                }`}
              >
                <Icon size={20} strokeWidth={2} />
                <span>{item.title}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Connection Status */}
      <div className={styles.connection}>
        <div className={styles.connectionIcon}>
          <Wifi size={20} />
        </div>

        <div className={styles.connectionInfo}>
          <span>وضعیت سیستم</span>

          <div className={styles.connectionStatus}>
            <span className={styles.statusDot} />
            <span>متصل</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
