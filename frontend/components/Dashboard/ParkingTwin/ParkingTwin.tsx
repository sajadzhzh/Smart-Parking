import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ParkingSquare,
  Trees,
} from "lucide-react";

import styles from "./ParkingTwin.module.css";
import type { ParkingSlotData } from "../StatsCards/StatsCards";

type ParkingTwinProps = {
  slots: ParkingSlotData[];
};

export default function ParkingTwin({ slots }: ParkingTwinProps) {
  const getStatus = (status: string) => {
    switch (status.toLowerCase()) {
      case "occupied":
        return { label: "اشغال‌شده", className: styles.occupied };
      case "available":
        return { label: "آزاد", className: styles.available };
      default:
        return { label: "خطای سنسور", className: styles.error };
    }
  };

  return (
    <section className={styles.container}>
      <div className={styles.sectionHeader}>
        <div className={styles.titleGroup}>
          <div className={styles.titleIcon}>
            <ParkingSquare size={21} />
          </div>
          <div>
            <h2>نمای زنده پارکینگ</h2>
            <p>Parking Digital Twin</p>
          </div>
        </div>

        <div className={styles.liveStatus}>
          <span className={styles.liveDot} />
          <span>نمای لحظه‌ای</span>
        </div>
      </div>

      <div className={styles.gameArea}>
        <div className={styles.topEnvironment}>
          <div className={styles.sidewalk}>
            <div className={styles.planter}>
              <Trees size={19} />
            </div>
            <span>محوطه پارکینگ</span>
            <div className={styles.planter}>
              <Trees size={19} />
            </div>
          </div>
        </div>

        <div className={styles.parkingScene}>
          <div className={styles.sceneLabel}>
            <span>پارکینگ هوشمند</span>
            <span>{slots.length.toLocaleString("fa-IR")} جایگاه</span>
          </div>

          {slots.length > 0 ? (
            <div className={styles.parkingGrid}>
              {slots.map((slot) => {
                const status = getStatus(slot.status);
                const normalizedStatus = slot.status.toLowerCase();
                const isOccupied = normalizedStatus === "occupied";
                const isError = normalizedStatus === "error";

                return (
                  <article
                    key={slot.parking_id}
                    className={`${styles.parkingSlot} ${status.className}`}
                  >
                    <span className={styles.slotNumber}>
                      P-{slot.parking_id.toLocaleString("fa-IR")}
                    </span>

                    <span className={styles.slotLight} />

                    {isOccupied ? (
                      <div
                        className={styles.carSprite}
                        role="img"
                        aria-label="خودرو پارک شده"
                      >
                        <div className={styles.carRoof}>
                          <div className={styles.carWindshield} />
                          <div className={styles.carRearWindow} />
                          <div className={styles.carCenterLine} />
                        </div>

                        <div className={styles.carFrontLights}>
                          <span />
                          <span />
                        </div>

                        <div className={styles.carRearLights}>
                          <span />
                          <span />
                        </div>

                        <div className={styles.carShadow} />
                      </div>
                    ) : isError ? (
                      <div className={styles.errorIcon}>
                        <AlertTriangle size={28} />
                      </div>
                    ) : (
                      <div className={styles.emptyParking}>
                        <span>P</span>
                        <small>FREE</small>
                      </div>
                    )}

                    <div className={styles.slotInfo}>
                      <span>{status.label}</span>
                      <small>
                        {isError
                          ? "بدون داده"
                          : `${slot.distance.toLocaleString("fa-IR")} cm`}
                      </small>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className={styles.emptyState}>
              <ParkingSquare size={38} />
              <p>اطلاعات جایگاه‌ها در دسترس نیست.</p>
            </div>
          )}
        </div>

        <div className={styles.drivingLane}>
          <div className={styles.roadLabel}>مسیر عبور خودرو</div>

          <div className={styles.roadMarking}>
            <div className={styles.roadArrow}>
              <ArrowRight size={24} />
            </div>
            <div className={styles.roadDashedLine} />
            <div className={styles.roadArrow}>
              <ArrowLeft size={24} />
            </div>
          </div>

          <div className={styles.roadEntry}>
            <span>ورودی</span>
            <ArrowRight size={16} />
          </div>

          <div className={styles.roadExit}>
            <ArrowLeft size={16} />
            <span>خروجی</span>
          </div>
        </div>

        <div className={styles.bottomCurb}>
          {Array.from({ length: 12 }).map((_, index) => (
            <span key={index} />
          ))}
        </div>
      </div>

      <div className={styles.legend}>
        <div className={styles.legendItem}>
          <span className={`${styles.legendDot} ${styles.availableDot}`} />
          <span>آزاد</span>
        </div>

        <div className={styles.legendItem}>
          <span className={`${styles.legendDot} ${styles.occupiedDot}`} />
          <span>اشغال‌شده</span>
        </div>

        <div className={styles.legendItem}>
          <span className={`${styles.legendDot} ${styles.errorDot}`} />
          <span>خطای سنسور</span>
        </div>
      </div>
    </section>
  );
}