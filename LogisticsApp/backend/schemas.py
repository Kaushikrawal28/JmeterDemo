from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class DriverBase(BaseModel):
    name: str
    license_no: str
    is_blacklisted: bool = False

class DriverCreate(DriverBase):
    pass

class Driver(DriverBase):
    id: int
    class Config:
        orm_mode = True

class VehicleBase(BaseModel):
    vehicle_no: str
    type: str
    registration_no: str
    fitness_expiry_date: datetime

class VehicleCreate(VehicleBase):
    pass

class Vehicle(VehicleBase):
    id: int
    class Config:
        orm_mode = True

class EntryBase(BaseModel):
    plant: str
    driver_id: int
    vehicle_id: int
    material_details: str

class EntryCreate(EntryBase):
    pass

class Entry(EntryBase):
    id: int
    in_time: datetime
    security_check_time: Optional[datetime] = None
    status: str
    
    driver: Driver
    vehicle: Vehicle

    class Config:
        orm_mode = True
