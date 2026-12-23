
"use client";

import {
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  CheckCircle2,
  XCircle,
} from "lucide-react";

import type { HistoryRecord } from "../HistoryStats/HistoryStats";
import styles from "./HistoryTable.module.css";

type HistoryTableProps = {
  records: HistoryRecord[];
  loading: boolean;
  offset: number;
  limit: number;
  hasNext: boolean;
  onPageChange: (newOffset: number) => void;
};

export default function HistoryTable({
  records,
  loading,
  offset,
  limit,
  hasNext,
  onPageChange,
}: HistoryTableProps) {
  const hasPreviousPage = offset > 0;

  const getStatus = (status: HistoryRecord["status"]) => {
    switch (status) {
      case "OCCUPIED":
        return {
          label: "اشغال شده",
          icon: <XCircle size={16} />,
          className: styles.occupied,
        };

      case "AVAILABLE":
        return {
          label: "آزاد شده",
          icon: <CheckCircle2 size={16} />,
          className: styles.available,
        };

      case "ERROR":
        return {
          label: "خطای سنسور",
          icon: <AlertTriangle size={16} />,
          className: styles.error,
        };
    }
  };

  const formatDate = (date: string) => {
    return new Intl.DateTimeFormat("fa-IR", {
      calendar: "persian",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      timeZone: "Asia/Tehran",
    }).format(new Date(date));
  };

  const formatTime = (date: string) => {
    return new Intl.DateTimeFormat("fa-IR", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      timeZone: "Asia/Tehran",
    }).format(new Date(date));
  };

  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>لیست رویدادها</h2>
          <p className={styles.description}>
            جزئیات تغییر وضعیت جایگاه‌های پارکینگ
          </p>
        </div>
      </div>

      {loading ? (
        <div className={styles.emptyState}>
          در حال دریافت اطلاعات...
        </div>
      ) : records.length === 0 ? (
        <div className={styles.emptyState}>
          <AlertTriangle size={32} />
          <p>هیچ رویدادی برای نمایش وجود ندارد.</p>
        </div>
      ) : (
        <>
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>شناسه</th>
                  <th>شماره جایگاه</th>
                  <th>وضعیت</th>
                  <th>فاصله سنسور</th>
                  <th>تاریخ</th>
                  <th>ساعت</th>
                </tr>
              </thead>

              <tbody>
                {records.map((record) => {
                  const status = getStatus(record.status);

                  return (
                    <tr key={record.id}>
                      <td className={styles.idCell}>
                        #{record.id}
                      </td>

                      <td>جایگاه {record.parking_id}</td>

                      <td>
                        <span
                          className={`${styles.status} ${status.className}`}
                        >
                          {status.icon}
                          {status.label}
                        </span>
                      </td>

                      <td>{record.distance} سانتی‌متر</td>

                      <td>{formatDate(record.created_at)}</td>

                      <td className={styles.timeCell}>
                        {formatTime(record.created_at)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className={styles.pagination}>
            <span className={styles.recordCount}>
              نمایش{" "}
              {(offset + 1).toLocaleString("fa-IR")} تا{" "}
              {(offset + records.length).toLocaleString("fa-IR")}
            </span>

            <div className={styles.paginationControls}>
              <button
                type="button"
                className={styles.pageArrow}
                onClick={() => onPageChange(offset - limit)}
                disabled={!hasPreviousPage || loading}
                aria-label="صفحه قبلی"
              >
                <ChevronRight size={18} />
              </button>

              <span className={styles.pageInfo}>
                صفحه{" "}
                {(Math.floor(offset / limit) + 1).toLocaleString("fa-IR")}
              </span>

              <button
                type="button"
                className={styles.pageArrow}
                onClick={() => onPageChange(offset + limit)}
                disabled={!hasNext || loading}
                aria-label="صفحه بعدی"
              >
                <ChevronLeft size={18} />
              </button>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
