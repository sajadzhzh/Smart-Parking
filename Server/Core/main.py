from fastapi import FastAPI, status, Depends, WebSocket, WebSocketDisconnect, Query
from Models.parking import Parking, ParkingRecordResponse
from DataBase.connection import engine, get_db
from DataBase.base import Base
from Schema.parking import ParkingRecord, ParkingSlot
from sqlalchemy.orm import Session
from sqlalchemy import select, desc
from WebSocket.manager import ConnectionManager


Base.metadata.create_all(engine)

app = FastAPI(
    title="Smart-Parking API",
    description="Backend API for Smart-Parking platform",
    version="1.0.0"
)

manager = ConnectionManager()


@app.get("/")
def root():
    return{
        "details" : "Smart-Parking API is running!"
    }

@app.post("/parking/update", status_code=status.HTTP_200_OK)
async def update_parking(data: Parking, db: Session = Depends(get_db)):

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

    parking_record = ParkingRecord(
    parking_id=data.parking_id,
    distance=data.distance,
    status=data.status
    )

    db.add(parking_record)

    db.commit()

    await manager.broadcast(data.model_dump())

    return{
        "details" : "Parking data received"
    }

@app.websocket("/ws/parking")
async def websocket_endpoint(webSocket: WebSocket):
    await manager.connect(webSocket)

    try:
        while True:
            await webSocket.receive_text()
    except WebSocketDisconnect:
        await manager.disconnect(webSocket)
        print("Client DisConnected!")

@app.get("/parking/slots", status_code=status.HTTP_200_OK, response_model= list[Parking])
def get_current_status_for_all(db: Session = Depends(get_db)):
    stmt = select(ParkingSlot)

    parking_slots = db.execute(stmt).scalars().all()

    if parking_slots:
        return parking_slots
    else:
        return []

@app.get("/parking/records/", response_model= list[ParkingRecordResponse])
def get_parking_history(db: Session= Depends(get_db), limit: int= Query(default= None , gt=0, le=100), offset: int= Query(default=0, ge=0)):
    if limit:
        stmt = select(ParkingRecord).limit(limit).offset(offset).order_by(desc(ParkingRecord.created_at))

        record= db.execute(stmt).scalars().all()

        return record
    else:
        stmt = select(ParkingRecord).order_by(desc(ParkingRecord.created_at))
        
        record= db.execute(stmt).scalars().all()
        
        return record