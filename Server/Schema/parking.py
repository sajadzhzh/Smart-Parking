from DataBase.base import Base
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy import ForeignKey
from datetime import datetime, timezone


class ParkingSlot(Base):
    __tablename__= "parking_slots"

    id: Mapped[int] = mapped_column(primary_key=True, nullable=False)
    parking_id: Mapped[int] = mapped_column(unique=True, nullable=False)
    distance: Mapped[float] = mapped_column(nullable=False)
    status: Mapped[str] = mapped_column(nullable=False)

    records: Mapped[list["ParkingRecord"]] = relationship(
    back_populates="parking_slot"
    )


class ParkingRecord(Base):
    __tablename__= "parking_records"

    id: Mapped[int] = mapped_column(primary_key=True, nullable=False)
    parking_id: Mapped[int] = mapped_column(ForeignKey("parking_slots.parking_id"), nullable=False)
    distance: Mapped[float] = mapped_column(nullable=False)
    status: Mapped[str] = mapped_column(nullable=False)
    created_at: Mapped[datetime] = mapped_column(default=lambda: datetime.now(timezone.utc), nullable=False)

    parking_slot: Mapped["ParkingSlot"] = relationship(
    back_populates="records"
    )