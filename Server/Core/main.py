from fastapi import FastAPI, status, Depends
from Models.parking import Parking
from DataBase.connection import engine, get_db
from DataBase.base import Base
from Schema.parking import ParkingRecord, ParkingSlot
from sqlalchemy.orm import Session
from sqlalchemy import select


Base.metadata.create_all(engine)

app = FastAPI(
    title="Smart-Parking API",
    description="Backend API for Smart-Parking platform",
    version="1.0.0"
)


@app.get("/")
def root():
    return{
        "details" : "Smart-Parking API is running!"
    }

@app.post("/parking/update", status_code=status.HTTP_200_OK)
def update_parking(data: Parking, db: Session = Depends(get_db)):

    stmt = select(ParkingSlot).where(
    ParkingSlot.parking_id == data.parking_id
    )

    parking_slot = db.execute(stmt).scalar_one_or_none()

    if parking_slot:
        parking_slot.distance = data.distance
        parking_slot.status = data.status

    else:
        new_slot = ParkingSlot(
            parking_id=data.parking_id,
            distance=data.distance,
            status=data.status
        )

        db.add(new_slot)

    db.commit()

    return{
        "details" : "Parking data received"
    }