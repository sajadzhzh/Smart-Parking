from fastapi import FastAPI, status, Depends, WebSocket, WebSocketDisconnect, Query
from Models.parking import Parking, ParkingHistoryResponse
from DataBase.connection import engine, get_db
from DataBase.base import Base
from Schema.parking import ParkingRecord, ParkingSlot
from sqlalchemy.orm import Session
from sqlalchemy import select, desc
from WebSocket.manager import ConnectionManager
from fastapi.middleware.cors import CORSMiddleware


Base.metadata.create_all(engine)

app = FastAPI(
    title="Smart-Parking API",
    description="Backend API for Smart-Parking platform",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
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


from datetime import datetime

@app.get(
    "/parking/records/",
    response_model=ParkingHistoryResponse
)
def get_parking_history(
    db: Session = Depends(get_db),
    limit: int = Query(default=10, gt=0, le=100),
    offset: int = Query(default=0, ge=0),
    parking_id: int | None = Query(default=None, gt=0),
    status: str | None = Query(default=None),
    start_date: datetime | None = Query(default=None),
    end_date: datetime | None = Query(default=None),
):
    stmt = select(ParkingRecord)

    if parking_id is not None:
        stmt = stmt.where(ParkingRecord.parking_id == parking_id)

    if status:
        stmt = stmt.where(ParkingRecord.status == status.upper())

    if start_date:
        stmt = stmt.where(ParkingRecord.created_at >= start_date)

    if end_date:
        stmt = stmt.where(ParkingRecord.created_at <= end_date)

    records = db.execute(
        stmt.order_by(
            desc(ParkingRecord.created_at),
            desc(ParkingRecord.id)
        )
        .offset(offset)
        .limit(limit + 1)
    ).scalars().all()

    has_next = len(records) > limit
    records = records[:limit]

    return {
        "items": records,
        "has_next": has_next,
        "limit": limit,
        "offset": offset
    }
