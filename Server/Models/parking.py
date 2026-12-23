from pydantic import BaseModel, ConfigDict
from datetime import datetime

class Parking(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    parking_id: int
    distance: float
    status: str


class ParkingRecord(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    parking_id: int
    distance: float
    status: str
    created_at: datetime

class ParkingHistoryResponse(BaseModel):
    items: list[ParkingRecord]
    has_next: bool
    limit: int
    offset: int