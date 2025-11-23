from sqlalchemy.orm import Session
import models, schemas
from datetime import datetime

def get_driver(db: Session, driver_id: int):
    return db.query(models.Driver).filter(models.Driver.id == driver_id).first()

def get_driver_by_license(db: Session, license_no: str):
    return db.query(models.Driver).filter(models.Driver.license_no == license_no).first()

def create_driver(db: Session, driver: schemas.DriverCreate):
    db_driver = models.Driver(**driver.dict())
    db.add(db_driver)
    db.commit()
    db.refresh(db_driver)
    return db_driver

def get_vehicle(db: Session, vehicle_id: int):
    return db.query(models.Vehicle).filter(models.Vehicle.id == vehicle_id).first()

def get_vehicle_by_no(db: Session, vehicle_no: str):
    return db.query(models.Vehicle).filter(models.Vehicle.vehicle_no == vehicle_no).first()

def create_vehicle(db: Session, vehicle: schemas.VehicleCreate):
    db_vehicle = models.Vehicle(**vehicle.dict())
    db.add(db_vehicle)
    db.commit()
    db.refresh(db_vehicle)
    return db_vehicle

def create_entry(db: Session, entry: schemas.EntryCreate):
    # Validations are handled in the route, but we could add them here too
    db_entry = models.Entry(**entry.dict())
    db.add(db_entry)
    db.commit()
    db.refresh(db_entry)
    return db_entry

def get_entries(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Entry).offset(skip).limit(limit).all()

def update_security_check(db: Session, entry_id: int):
    db_entry = db.query(models.Entry).filter(models.Entry.id == entry_id).first()
    if db_entry:
        db_entry.security_check_time = datetime.utcnow()
        db_entry.status = "CLEARED"
        db.commit()
        db.refresh(db_entry)
    return db_entry
