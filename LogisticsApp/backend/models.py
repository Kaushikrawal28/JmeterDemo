from sqlalchemy import Boolean, Column, ForeignKey, Integer, String, DateTime
from sqlalchemy.orm import relationship
from database import Base
import datetime

class Driver(Base):
    __tablename__ = "drivers"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    license_no = Column(String, unique=True, index=True)
    is_blacklisted = Column(Boolean, default=False)

    entries = relationship("Entry", back_populates="driver")

class Vehicle(Base):
    __tablename__ = "vehicles"

    id = Column(Integer, primary_key=True, index=True)
    vehicle_no = Column(String, unique=True, index=True)
    type = Column(String)
    registration_no = Column(String)
    fitness_expiry_date = Column(DateTime)

    entries = relationship("Entry", back_populates="vehicle")

class Entry(Base):
    __tablename__ = "entries"

    id = Column(Integer, primary_key=True, index=True)
    plant = Column(String)
    driver_id = Column(Integer, ForeignKey("drivers.id"))
    vehicle_id = Column(Integer, ForeignKey("vehicles.id"))
    material_details = Column(String)
    in_time = Column(DateTime, default=datetime.datetime.utcnow)
    security_check_time = Column(DateTime, nullable=True)
    status = Column(String, default="IN_PREMISES") # IN_PREMISES, CLEARED

    driver = relationship("Driver", back_populates="entries")
    vehicle = relationship("Vehicle", back_populates="entries")
