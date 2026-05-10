import os
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from dotenv import load_dotenv

# Load parameters from the .env file
load_dotenv()

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./trading_journal.db")

# Create connection engine
engine_args = {}
if DATABASE_URL.startswith("sqlite"):
    engine_args["connect_args"] = {"check_same_thread": False}

engine = create_engine(DATABASE_URL, **engine_args)

# Setup runtime database sessions
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base class structural definition for models
Base = declarative_base()

# Helper engine to grab database execution loops safely
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
