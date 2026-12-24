
import {
  Building2,
  CarFront,
  Cpu,
  Fingerprint,
} from "lucide-react";

import styles from "../Settings.module.css";

const parkingInfo = [
  {
    label: "نام پارکینگ",
    value: "Smart Parking",
    icon: Building2,
  },
  {
    label: "تعداد جایگاه‌ها",
    value: "۴ جایگاه",
    icon: CarFront,
  },
  {
    label: "تعداد سنسورها",
    value: "۴ سنسور",
    icon: Cpu,
  },
  {
    label: "شناسه پروژه",
    value: "SMART-PARKING",
    icon: Fingerprint,
  },
];

export default function ParkingInfo() {
  return (
    <section className={styles.card}>
      <div className={styles.sectionHeader}>
        <div>
          <h2>اطلاعات پارکینگ</h2>
          <p>مشخصات کلی مجموعه پارکینگ</p>
        </div>

        <div className={styles.headerIcon}>
          <Building2 size={21} />
        </div>
      </div>

      <div className={styles.infoGrid}>
        {parkingInfo.map((item) => {
          const Icon = item.icon;

          return (
            <div className={styles.infoItem} key={item.label}>
              <div className={styles.infoIcon}>
                <Icon size={19} />
              </div>

              <div className={styles.infoContent}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.readOnlyNote}>
        اطلاعات این بخش در نسخه فعلی به‌صورت ثابت تعریف شده‌اند.
      </div>
    </section>
  );
}
