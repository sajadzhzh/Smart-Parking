from fastapi import FastAPI, status, Depends, WebSocket, WebSocketDisconnect, Query
from Models.parking import Parking, ParkingHistoryResponse
from DataBase.connection import engine, get_db
from DataBase.base import Base
from Schema.parking import ParkingRecord, ParkingSlot
from sqlalchemy.orm import Session
from sqlalchemy import select, desc, func, case
from WebSocket.manager import ConnectionManager
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime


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


# -----------------------------
# Analytics Helper
# -----------------------------

def get_analytics_filters(
    start_date: datetime | None,
    end_date: datetime | None
):
    conditions = []

    if start_date is not None:
        conditions.append(
            ParkingRecord.created_at >= start_date
        )

    if end_date is not None:
        conditions.append(
            ParkingRecord.created_at <= end_date
        )

    return conditions



@app.get("/analytics/overview")
def get_analytics_overview(
    start_date: datetime | None = Query(None),
    end_date: datetime | None = Query(None),
    db: Session = Depends(get_db)
):
    conditions = get_analytics_filters(
        start_date,
        end_date
    )

    statement = select(
        func.count(ParkingRecord.id).label("total_events"),

        func.coalesce(
            func.sum(
                case(
                    (
                        func.upper(ParkingRecord.status) == "OCCUPIED",
                        1
                    ),
                    else_=0
                )
            ),
            0
        ).label("occupied_events"),

        func.coalesce(
            func.sum(
                case(
                    (
                        func.upper(ParkingRecord.status) == "AVAILABLE",
                        1
                    ),
                    else_=0
                )
            ),
            0
        ).label("available_events"),

        func.coalesce(
            func.sum(
                case(
                    (
                        func.upper(ParkingRecord.status) == "ERROR",
                        1
                    ),
                    else_=0
                )
            ),
            0
        ).label("error_events")
    ).where(*conditions)

    result = db.execute(statement).one()

    total = result.total_events
    occupied = result.occupied_events
    available = result.available_events
    errors = result.error_events

    occupancy_rate = (
        round((occupied / total) * 100, 2)
        if total > 0
        else 0
    )

    return {
        "total_events": total,
        "occupied_events": occupied,
        "available_events": available,
        "error_events": errors,
        "occupancy_event_rate": occupancy_rate
    }


@app.get("/analytics/slots")
def get_analytics_slots(
    start_date: datetime | None = Query(None),
    end_date: datetime | None = Query(None),
    db: Session = Depends(get_db)
):
    conditions = get_analytics_filters(
        start_date,
        end_date
    )

    slot_stats = (
        select(
            ParkingRecord.parking_id.label("parking_id"),

            func.count(
                ParkingRecord.id
            ).label("total_events"),

            func.coalesce(
                func.sum(
                    case(
                        (
                            func.upper(ParkingRecord.status) == "OCCUPIED",
                            1
                        ),
                        else_=0
                    )
                ),
                0
            ).label("occupied_events"),

            func.coalesce(
                func.sum(
                    case(
                        (
                            func.upper(ParkingRecord.status) == "AVAILABLE",
                            1
                        ),
                        else_=0
                    )
                ),
                0
            ).label("available_events"),

            func.coalesce(
                func.sum(
                    case(
                        (
                            func.upper(ParkingRecord.status) == "ERROR",
                            1
                        ),
                        else_=0
                    )
                ),
                0
            ).label("error_events")
        )
        .where(*conditions)
        .group_by(ParkingRecord.parking_id)
        .subquery()
    )

    statement = (
        select(
            ParkingSlot.parking_id,
            ParkingSlot.distance,
            ParkingSlot.status,

            func.coalesce(
                slot_stats.c.total_events,
                0
            ).label("total_events"),

            func.coalesce(
                slot_stats.c.occupied_events,
                0
            ).label("occupied_events"),

            func.coalesce(
                slot_stats.c.available_events,
                0
            ).label("available_events"),

            func.coalesce(
                slot_stats.c.error_events,
                0
            ).label("error_events")
        )
        .outerjoin(
            slot_stats,
            ParkingSlot.parking_id == slot_stats.c.parking_id
        )
        .order_by(ParkingSlot.parking_id)
    )

    results = db.execute(statement).all()

    return {
        "slots": [
            {
                "parking_id": row.parking_id,
                "current_status": row.status,
                "current_distance": row.distance,
                "total_events": row.total_events,
                "occupied_events": row.occupied_events,
                "available_events": row.available_events,
                "error_events": row.error_events
            }
            for row in results
        ]
    }



@app.get("/analytics/timeline")
def get_analytics_timeline(
    start_date: datetime | None = Query(None),
    end_date: datetime | None = Query(None),
    db: Session = Depends(get_db)
):
    conditions = get_analytics_filters(
        start_date,
        end_date
    )

    statement = (
        select(
            func.date(
                ParkingRecord.created_at
            ).label("date"),

            func.upper(
                ParkingRecord.status
            ).label("status"),

            func.count(
                ParkingRecord.id
            ).label("count")
        )
        .where(*conditions)
        .group_by(
            func.date(ParkingRecord.created_at),
            func.upper(ParkingRecord.status)
        )
        .order_by(
            func.date(ParkingRecord.created_at)
        )
    )

    results = db.execute(statement).all()

    timeline = {}

    for row in results:
        date = row.date

        if date not in timeline:
            timeline[date] = {
                "date": date,
                "occupied": 0,
                "available": 0,
                "error": 0,
                "total": 0
            }

        if row.status == "OCCUPIED":
            timeline[date]["occupied"] = row.count

        elif row.status == "AVAILABLE":
            timeline[date]["available"] = row.count

        elif row.status == "ERROR":
            timeline[date]["error"] = row.count

        timeline[date]["total"] += row.count

    return {
        "timeline": list(timeline.values())
    }
