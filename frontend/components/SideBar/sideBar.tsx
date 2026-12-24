
"use client";

import { useEffect, useState } from "react";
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

const WS_URL = "ws://127.0.0.1:8000/ws/parking";
const RECONNECT_DELAY = 3000;

type ConnectionStatus = "connecting" | "connected" | "disconnected";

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
  const [connectionStatus, setConnectionStatus] =
    useState<ConnectionStatus>("connecting");

  useEffect(() => {
    let socket: WebSocket | null = null;
    let reconnectTimer: ReturnType<typeof setTimeout> | null = null;
    let isActive = true;

    const connect = () => {
      if (!isActive) return;

      setConnectionStatus("connecting");

      try {
        socket = new WebSocket(WS_URL);

        socket.onopen = () => {
          if (!isActive) return;

          setConnectionStatus("connected");
        };

        socket.onclose = () => {
          if (!isActive) return;

          setConnectionStatus("disconnected");

          reconnectTimer = setTimeout(() => {
            connect();
          }, RECONNECT_DELAY);
        };

        // خطاهای WebSocket معمولاً با onclose دنبال می‌شوند.
        // برای جلوگیری از شلوغ شدن Console چیزی لاگ نمی‌کنیم.
        socket.onerror = () => {};
      } catch {
        if (!isActive) return;

        setConnectionStatus("disconnected");

        reconnectTimer = setTimeout(() => {
          connect();
        }, RECONNECT_DELAY);
      }
    };

    // تأخیر کوتاه برای جلوگیری از اتصال اضافی در React Strict Mode
    const initialTimer = setTimeout(connect, 0);

    return () => {
      isActive = false;

      clearTimeout(initialTimer);

      if (reconnectTimer) {
        clearTimeout(reconnectTimer);
      }

      if (socket) {
        socket.onopen = null;
        socket.onclose = null;
        socket.onerror = null;
        socket.onmessage = null;

        if (
          socket.readyState === WebSocket.CONNECTING ||
          socket.readyState === WebSocket.OPEN
        ) {
          socket.close();
        }
      }
    };
  }, []);

  const closeSidebar = () => setIsOpen(false);

  const statusText = {
    connecting: "در حال اتصال",
    connected: "متصل",
    disconnected: "قطع‌شده",
  };

  const statusClass = {
    connecting: styles.statusConnecting,
    connected: styles.statusConnected,
    disconnected: styles.statusDisconnected,
  };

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
        className={`${styles.overlay} ${
          isOpen ? styles.overlayVisible : ""
        }`}
        onClick={closeSidebar}
      />

      {/* Sidebar */}
      <aside
        className={`${styles.sidebar} ${
          isOpen ? styles.sidebarOpen : ""
        }`}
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
          <div
            className={`${styles.connectionIcon} ${
              statusClass[connectionStatus]
            }`}
          >
            <Wifi size={20} />
          </div>

          <div className={styles.connectionInfo}>
            <span>وضعیت سیستم</span>

            <div
              className={`${styles.connectionStatus} ${
                statusClass[connectionStatus]
              }`}
            >
              <span className={styles.statusDot} />
              <span>{statusText[connectionStatus]}</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
