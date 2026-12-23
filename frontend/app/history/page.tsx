
import HistoryStats, {
  type HistoryRecord,
} from "@/components/History/HistoryStats/HistoryStats";

const demoRecords: HistoryRecord[] = [
  {
    id: 1,
    parking_id: 1,
    distance: 12,
    status: "OCCUPIED",
    created_at: "2026-12-23T10:30:00",
  },
  {
    id: 2,
    parking_id: 2,
    distance: 45,
    status: "AVAILABLE",
    created_at: "2026-12-23T10:25:00",
  },
  {
    id: 3,
    parking_id: 3,
    distance: 0,
    status: "ERROR",
    created_at: "2026-12-23T10:20:00",
  },
  {
    id: 4,
    parking_id: 4,
    distance: 15,
    status: "OCCUPIED",
    created_at: "2026-12-23T10:15:00",
  },
];

export default function HistoryPage() {
  return (
    <div>
      <HistoryStats records={demoRecords} />
    </div>
  );
}
