
"use client";

import { useState } from "react";
import DatePicker from "react-multi-date-picker";
import DateObject from "react-date-object";

import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import gregorian from "react-date-object/calendars/gregorian";

import {
  Search,
  RotateCcw,
  CalendarDays,
  Filter,
} from "lucide-react";

import type { HistoryRecord } from "../HistoryStats/HistoryStats";
import styles from "./HistoryFilters.module.css";

export type HistoryFilterValues = {
  parkingId: string;
  status: string;
  startDate: string;
  endDate: string;
};

type HistoryFiltersProps = {
  records: HistoryRecord[];
  onFilter: (filteredRecords: HistoryRecord[]) => void;
};

// تبدیل تاریخ شمسی به شروع روز در منطقه زمانی ایران
const getTehranStartOfDay = (value: string): Date | null => {
  if (!value) return null;

  const persianDate = new DateObject({
    date: value,
    format: "YYYY/MM/DD",
    calendar: persian,
    locale: persian_fa,
  });

  const date = persianDate.convert(gregorian);

  // ساعت رسمی ایران: UTC+03:30
  return new Date(
    Date.UTC(
      date.year,
      date.month.number - 1,
      date.day,
      -3,
      -30
    )
  );
};

export default function HistoryFilters({
  records,
  onFilter,
}: HistoryFiltersProps) {
  const initialFilters: HistoryFilterValues = {
    parkingId: "all",
    status: "all",
    startDate: "",
    endDate: "",
  };

  const [filters, setFilters] =
    useState<HistoryFilterValues>(initialFilters);

  const handleChange = (
    field: keyof HistoryFilterValues,
    value: string
  ) => {
    setFilters((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleFilter = () => {
    const startDate = getTehranStartOfDay(filters.startDate);

    const endDateStart = getTehranStartOfDay(filters.endDate);

    const endDate = endDateStart
      ? new Date(endDateStart.getTime() + 24 * 60 * 60 * 1000 - 1)
      : null;

    const filtered = records.filter((record) => {
      const recordDate = new Date(record.created_at);

      const matchesParking =
        filters.parkingId === "all" ||
        record.parking_id.toString() === filters.parkingId;

      const matchesStatus =
        filters.status === "all" ||
        record.status === filters.status;

      const matchesStart =
        !startDate || recordDate >= startDate;

      const matchesEnd =
        !endDate || recordDate <= endDate;

      return (
        matchesParking &&
        matchesStatus &&
        matchesStart &&
        matchesEnd
      );
    });

    onFilter(filtered);
  };

  const handleReset = () => {
    setFilters(initialFilters);
    onFilter(records);
  };

  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <div className={styles.titleWrapper}>
          <div className={styles.titleIcon}>
            <Filter size={19} />
          </div>

          <div>
            <h2>فیلتر تاریخچه</h2>
            <p>رویدادهای موردنظر خود را پیدا کنید.</p>
          </div>
        </div>

        <button
          className={styles.resetButton}
          onClick={handleReset}
          type="button"
        >
          <RotateCcw size={15} />
          حذف فیلترها
        </button>
      </div>

      <div className={styles.filters}>
        <div className={styles.field}>
          <label htmlFor="parkingId">شماره جایگاه</label>

          <select
            id="parkingId"
            value={filters.parkingId}
            onChange={(e) =>
              handleChange("parkingId", e.target.value)
            }
          >
            <option value="all">تمام جایگاه‌ها</option>
            <option value="1">جایگاه ۱</option>
            <option value="2">جایگاه ۲</option>
            <option value="3">جایگاه ۳</option>
            <option value="4">جایگاه ۴</option>
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="status">وضعیت رویداد</label>

          <select
            id="status"
            value={filters.status}
            onChange={(e) =>
              handleChange("status", e.target.value)
            }
          >
            <option value="all">تمام وضعیت‌ها</option>
            <option value="OCCUPIED">اشغال جایگاه</option>
            <option value="AVAILABLE">آزاد شدن جایگاه</option>
            <option value="ERROR">خطای سنسور</option>
          </select>
        </div>

        <div className={styles.field}>
          <label>از تاریخ</label>

          <div className={styles.dateWrapper}>
            <CalendarDays size={16} />

            <DatePicker
              calendar={persian}
              locale={persian_fa}
              value={filters.startDate || ""}
              onChange={(date) =>
                handleChange(
                  "startDate",
                  date ? date.format("YYYY/MM/DD") : ""
                )
              }
              format="YYYY/MM/DD"
              calendarPosition="bottom-right"
              placeholder="انتخاب تاریخ شروع"
              inputClass={styles.dateInput}
              editable={false}
            />
          </div>
        </div>

        <div className={styles.field}>
          <label>تا تاریخ</label>

          <div className={styles.dateWrapper}>
            <CalendarDays size={16} />

            <DatePicker
              calendar={persian}
              locale={persian_fa}
              value={filters.endDate || ""}
              onChange={(date) =>
                handleChange(
                  "endDate",
                  date ? date.format("YYYY/MM/DD") : ""
                )
              }
              format="YYYY/MM/DD"
              calendarPosition="bottom-right"
              placeholder="انتخاب تاریخ پایان"
              inputClass={styles.dateInput}
              editable={false}
            />
          </div>
        </div>

        <button
          type="button"
          className={styles.searchButton}
          onClick={handleFilter}
        >
          <Search size={17} />
          اعمال فیلتر
        </button>
      </div>
    </section>
  );
}
