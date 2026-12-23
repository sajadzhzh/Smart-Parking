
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

import styles from "./HistoryFilters.module.css";

export type HistoryFilterValues = {
  parkingId: string;
  status: string;
  startDate: string;
  endDate: string;
};

type HistoryFiltersProps = {
  onFilter: (filters: HistoryFilterValues) => void;
};

const initialFilters: HistoryFilterValues = {
  parkingId: "all",
  status: "all",
  startDate: "",
  endDate: "",
};

// تبدیل تاریخ شمسی به ISO با ساعت شروع روز ایران
const getTehranStartOfDay = (value: string): string => {
  if (!value) return "";

  const persianDate = new DateObject({
    date: value,
    format: "YYYY/MM/DD",
    calendar: persian,
    locale: persian_fa,
  });

  const date = persianDate.convert(gregorian);

  const utcDate = new Date(
    Date.UTC(
      date.year,
      date.month.number - 1,
      date.day,
      -3,
      -30
    )
  );

  return utcDate.toISOString();
};

// تبدیل تاریخ شمسی به ISO با ساعت پایان روز ایران
const getTehranEndOfDay = (value: string): string => {
  if (!value) return "";

  const startOfDay = getTehranStartOfDay(value);

  const endDate = new Date(
    new Date(startOfDay).getTime() +
      24 * 60 * 60 * 1000 -
      1
  );

  return endDate.toISOString();
};

export default function HistoryFilters({
  onFilter,
}: HistoryFiltersProps) {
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
    if (
      filters.startDate &&
      filters.endDate &&
      filters.startDate > filters.endDate
    ) {
      return;
    }

    onFilter({
      parkingId: filters.parkingId,
      status: filters.status,
      startDate: getTehranStartOfDay(filters.startDate),
      endDate: getTehranEndOfDay(filters.endDate),
    });
  };

  const handleReset = () => {
    setFilters(initialFilters);
    onFilter(initialFilters);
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
