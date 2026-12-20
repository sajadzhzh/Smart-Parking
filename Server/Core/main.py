from fastapi import FastAPI, status
from Models.parking import Parking
from DataBase.connection import engine
from DataBase.base import Base
from Schema.parking import ParkingRecord, ParkingSlot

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
def update_parking(data: Parking):
    return{
        "details" : "Parking data received",
        "data" : {
            "parking_id" : data.parking_id,
            "distance" : data.distance,
            "status" : data.status
            }
    }