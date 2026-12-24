
import type { AnalyticsSlot } from "@/types/analytics";

import styles from "../Analytics.module.css";

type Props = {
  data: AnalyticsSlot[];
  loading: boolean;
};

export default function SlotsTable({
  data,
  loading,
}: Props) {
  const getStatus = (status: string) => {
    switch (status.toUpperCase()) {
      case "OCCUPIED":
        return {
          label: "اشغال‌شده",
          className: styles.statusOccupied,
        };

      case "AVAILABLE":
        return {
          label: "آزاد",
          className: styles.statusAvailable,
        };

      default:
        return {
          label: "خطای سنسور",
          className: styles.statusError,
        };
    }
  };

  return (
    <section className={styles.tableCard}>
      <div className={styles.cardHeader}>
        <h2>جزئیات جایگاه‌ها</h2>
        <span>{data.length} جایگاه</span>
      </div>

      <div className={styles.tableWrapper}>
        <table>
          <thead>
            <tr>
              <th>جایگاه</th>
              <th>وضعیت فعلی</th>
              <th>فاصله سنسور</th>
              <th>کل رویدادها</th>
              <th>اشغال</th>
              <th>آزاد</th>
              <th>خطا</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7}>
                  در حال دریافت اطلاعات...
                </td>
              </tr>
            ) : data.length === 0 ? (
              <tr>
                <td colSpan={7}>
                  داده‌ای برای نمایش وجود ندارد.
                </td>
              </tr>
            ) : (
              data.map((slot) => {
                const status = getStatus(slot.current_status);

                return (
                  <tr key={slot.parking_id}>
                    <td>جایگاه {slot.parking_id}</td>

                    <td>
                      <span
                        className={`${styles.status} ${status.className}`}
                      >
                        {status.label}
                      </span>
                    </td>

                    <td>
                      {slot.current_distance ?? "-"}
                      {slot.current_distance != null ? " cm" : ""}
                    </td>

                    <td>
                      {slot.total_events.toLocaleString("fa-IR")}
                    </td>

                    <td>
                      {slot.occupied_events.toLocaleString("fa-IR")}
                    </td>

                    <td>
                      {slot.available_events.toLocaleString("fa-IR")}
                    </td>

                    <td>
                      {slot.error_events.toLocaleString("fa-IR")}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
