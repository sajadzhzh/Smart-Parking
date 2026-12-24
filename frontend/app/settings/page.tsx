import ParkingInfo from "@/components/Settings/ParkingInfo/ParkingInfo";
import SystemStatus from "@/components/Settings/SystemStatus/SystemStatus";
import AboutSystem from "@/components/Settings/AboutSystem/AboutSystem";

import styles from "@/components/Settings/Settings.module.css";

export default function SettingsPage() {
  return (
    <div className={styles.container}>
      <header className={styles.pageHeader}>
        <div>
          <h1>تنظیمات</h1>
          <p>اطلاعات و وضعیت کلی سامانه هوشمند پارکینگ</p>
        </div>
      </header>

      <ParkingInfo />

      <SystemStatus />

      <AboutSystem />
    </div>
  );
}
