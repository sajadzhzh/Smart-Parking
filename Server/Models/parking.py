from pydantic import BaseModel

class Parking(BaseModel):
    parking_id: int
    distance: float
    status: str