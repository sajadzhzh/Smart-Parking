
import {
  Code2,
  Cpu,
  Database,
  Globe,
  Layers3,
  Radio,
} from "lucide-react";

import styles from "../Settings.module.css";

const technologies = [
  {
    name: "Next.js",
    description: "رابط کاربری و داشبورد",
    icon: Globe,
  },
  {
    name: "FastAPI",
    description: "بک‌اند و REST API",
    icon: Code2,
  },
  {
    name: "SQLite",
    description: "ذخیره‌سازی اطلاعات",
    icon: Database,
  },
  {
    name: "ESP32",
    description: "پردازش اطلاعات سنسورها",
    icon: Cpu,
  },
  {
    name: "MQTT",
    description: "انتقال اطلاعات سنسورها",
    icon: Radio,
  },
  {
    name: "WebSocket",
    description: "ارتباط زنده با داشبورد",
    icon: Layers3,
  },
];

export default function AboutSystem() {
  return (
    <section className={styles.card}>
      <div className={styles.sectionHeader}>
        <div>
          <h2>درباره سیستم</h2>
          <p>اطلاعات فنی و مشخصات نرم‌افزار</p>
        </div>

        <div className={styles.headerIcon}>
          <Layers3 size={21} />
        </div>
      </div>

      <div className={styles.aboutTop}>
        <div className={styles.projectLogo}>
          <Cpu size={32} />
        </div>

        <div>
          <h3>Smart Parking</h3>
          <p>سامانه هوشمند مدیریت پارکینگ</p>
          <span className={styles.version}>نسخه 1.0.0</span>
        </div>
      </div>

      <div className={styles.technologySection}>
        <h3>تکنولوژی‌های استفاده‌شده</h3>

        <div className={styles.technologyGrid}>
          {technologies.map((technology) => {
            const Icon = technology.icon;

            return (
              <div
                className={styles.technologyItem}
                key={technology.name}
              >
                <div className={styles.technologyIcon}>
                  <Icon size={20} />
                </div>

                <div>
                  <strong>{technology.name}</strong>
                  <span>{technology.description}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className={styles.aboutFooter}>
        این سامانه با هدف پایش وضعیت جایگاه‌های پارکینگ،
        ثبت رویدادها و نمایش زنده اطلاعات طراحی شده است.
      </div>
    </section>
  );
}
