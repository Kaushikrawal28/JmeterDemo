from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import models, schemas, crud
from database import SessionLocal, engine
from datetime import datetime

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Logistics App API")

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/drivers/", response_model=schemas.Driver)
def create_driver(driver: schemas.DriverCreate, db: Session = Depends(get_db)):
    db_driver = crud.get_driver_by_license(db, license_no=driver.license_no)
    if db_driver:
        raise HTTPException(status_code=400, detail="Driver already registered")
    return crud.create_driver(db=db, driver=driver)

@app.post("/vehicles/", response_model=schemas.Vehicle)
def create_vehicle(vehicle: schemas.VehicleCreate, db: Session = Depends(get_db)):
    db_vehicle = crud.get_vehicle_by_no(db, vehicle_no=vehicle.vehicle_no)
    if db_vehicle:
        raise HTTPException(status_code=400, detail="Vehicle already registered")
    return crud.create_vehicle(db=db, vehicle=vehicle)

@app.post("/entries/", response_model=schemas.Entry)
def create_entry(entry: schemas.EntryCreate, db: Session = Depends(get_db)):
    # 1. Check Driver Blacklist
    driver = crud.get_driver(db, driver_id=entry.driver_id)
    if not driver:
        raise HTTPException(status_code=404, detail="Driver not found")
    if driver.is_blacklisted:
        raise HTTPException(status_code=400, detail="Driver is BLACKLISTED. Entry denied.")

    # 2. Check Vehicle Fitness
    vehicle = crud.get_vehicle(db, vehicle_id=entry.vehicle_id)
    if not vehicle:
        raise HTTPException(status_code=404, detail="Vehicle not found")
    if vehicle.fitness_expiry_date < datetime.utcnow():
        raise HTTPException(status_code=400, detail="Vehicle Fitness EXPIRED. Please update details.")

    return crud.create_entry(db=db, entry=entry)

@app.get("/entries/", response_model=List[schemas.Entry])
def read_entries(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    entries = crud.get_entries(db, skip=skip, limit=limit)
    return entries

@app.put("/security/{entry_id}", response_model=schemas.Entry)
def security_check(entry_id: int, db: Session = Depends(get_db)):
    db_entry = crud.update_security_check(db, entry_id=entry_id)
    if not db_entry:
        raise HTTPException(status_code=404, detail="Entry not found")
    return db_entry
