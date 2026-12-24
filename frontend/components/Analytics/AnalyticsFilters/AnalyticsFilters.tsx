
"use client";

import { useState } from "react";

import DatePicker from "react-multi-date-picker";
import DateObject from "react-date-object";

import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";

import type { AnalyticsDateRange } from "@/types/analytics";

import styles from "../Analytics.module.css";

type Props = {
  loading: boolean;
  onFilter: (range: AnalyticsDateRange) => void;
};

export default function AnalyticsFilters({
  loading,
  onFilter,
}: Props) {
  const [range, setRange] = useState<AnalyticsDateRange>({
    start: null,
    end: null,
  });

  const [validationError, setValidationError] = useState("");

  const handleFilter = () => {
    if (
      range.start &&
      range.end &&
      range.start.toDate().getTime() >
        range.end.toDate().getTime()
    ) {
      setValidationError(
        "تاریخ شروع نباید بعد از تاریخ پایان باشد."
      );
      return;
    }

    setValidationError("");
    onFilter(range);
  };

  const handleReset = () => {
    const emptyRange: AnalyticsDateRange = {
      start: null,
      end: null,
    };

    setRange(emptyRange);
    setValidationError("");
    onFilter(emptyRange);
  };

  return (
    <section className={styles.filterCard}>
      <div className={styles.filterTitle}>
        <h2>فیلتر بازه زمانی</h2>
      </div>

      <div className={styles.filterControls}>
        <div className={styles.dateField}>
          <label>از تاریخ</label>

          <DatePicker
            value={range.start}
            onChange={(date) =>
              setRange((prev) => ({
                ...prev,
                start: date as DateObject | null,
              }))
            }
            calendar={persian}
            locale={persian_fa}
            calendarPosition="bottom-right"
            format="YYYY/MM/DD"
            placeholder="تاریخ شروع"
            inputClass={styles.dateInput}
            maxDate={range.end ?? undefined}
            editable={false}
          />
        </div>

        <div className={styles.dateField}>
          <label>تا تاریخ</label>

          <DatePicker
            value={range.end}
            onChange={(date) =>
              setRange((prev) => ({
                ...prev,
                end: date as DateObject | null,
              }))
            }
            calendar={persian}
            locale={persian_fa}
            calendarPosition="bottom-right"
            format="YYYY/MM/DD"
            placeholder="تاریخ پایان"
            inputClass={styles.dateInput}
            minDate={range.start ?? undefined}
            editable={false}
          />
        </div>

        <div className={styles.filterActions}>
          <button
            type="button"
            onClick={handleFilter}
            disabled={loading}
            className={styles.applyButton}
          >
            اعمال فیلتر
          </button>

          <button
            type="button"
            onClick={handleReset}
            disabled={loading}
            className={styles.resetButton}
          >
            پاک کردن
          </button>
        </div>
      </div>

      {validationError && (
        <p className={styles.validationError}>
          {validationError}
        </p>
      )}
    </section>
  );
}
