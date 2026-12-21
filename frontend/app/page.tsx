import ParkingTwin from "@/components/Dashboard/ParkingTwin/ParkingTwin";
import StatsCards, {
  type ParkingSlotData,
} from "@/components/Dashboard/StatsCards/StatsCards";

const demoSlots: ParkingSlotData[] = [
  { parking_id: 1, distance: 12, status: "OCCUPIED" },
  { parking_id: 2, distance: 45, status: "AVAILABLE" },
  { parking_id: 3, distance: 18, status: "OCCUPIED" },
  { parking_id: 4, distance: 0, status: "ERROR" },
];

export default function DashboardPage() {
  return (
    <div>
      <StatsCards slots={demoSlots} />
      <ParkingTwin slots={demoSlots} />
    </div>
  );
}