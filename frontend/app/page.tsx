import ParkingTwin from "@/components/Dashboard/ParkingTwin/ParkingTwin";
import StatsCards, {
  type ParkingSlotData,
} from "@/components/Dashboard/StatsCards/StatsCards";
import RecentActivity, {
  type ActivityItem,
} from "@/components/Dashboard/RecentActivity/RecentActivity";

const demoActivities: ActivityItem[] = [
  {
    id: 1,
    parking_id: 2,
    type: "OCCUPIED",
    time: "۱۴:۳۵",
  },
  {
    id: 2,
    parking_id: 4,
    type: "ERROR",
    time: "۱۴:۲۲",
  },
  {
    id: 3,
    parking_id: 1,
    type: "AVAILABLE",
    time: "۱۴:۱۰",
  },
  {
    id: 4,
    parking_id: 3,
    type: "OCCUPIED",
    time: "۱۳:۵۸",
  },
];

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
      <RecentActivity activities={demoActivities} />
    </div>
  );
}