"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  History,
  ChartNoAxesCombined,
  Settings,
  CarFront,
  Wifi,
  Menu,
  X,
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
  const [isOpen, setIsOpen] = useState(false);

  const closeSidebar = () => setIsOpen(false);

  return (
    <>
      {/* Mobile Topbar */}
      <header className={styles.mobileTopbar}>
        <div className={styles.mobileBrand}>
          <div className={styles.logo}>
            <CarFront size={24} />
          </div>

          <div className={styles.brandInfo}>
            <h2>Smart Parking</h2>
            <span>سیستم هوشمند پارکینگ</span>
          </div>
        </div>

        <button
          type="button"
          className={styles.menuButton}
          onClick={() => setIsOpen(true)}
          aria-label="باز کردن منو"
          aria-expanded={isOpen}
        >
          <Menu size={24} />
        </button>
      </header>

      {/* Mobile Overlay */}
      <button
        type="button"
        aria-label="بستن منو"
        className={`${styles.overlay} ${isOpen ? styles.overlayVisible : ""}`}
        onClick={closeSidebar}
      />

      {/* Sidebar */}
      <aside
        className={`${styles.sidebar} ${isOpen ? styles.sidebarOpen : ""}`}
      >
        {/* Brand */}
        <div className={styles.brand}>
          <div className={styles.logo}>
            <CarFront size={28} />
          </div>

          <div className={styles.brandInfo}>
            <h2>Smart Parking</h2>
            <span>سیستم هوشمند پارکینگ</span>
          </div>

          <button
            type="button"
            className={styles.closeButton}
            onClick={closeSidebar}
            aria-label="بستن منو"
          >
            <X size={22} />
          </button>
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
                  onClick={closeSidebar}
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
    </>
  );
}