import os
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# Configure the database connection for MySQL.
# You must set your actual MySQL root password here or via the DATABASE_URL environment variable.
SQLALCHEMY_DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "mysql+pymysql://root:password@localhost:3306/banking_credit_risk"
)

# Test that FastAPI can connect to the database
try:
    engine = create_engine(SQLALCHEMY_DATABASE_URL)
    with engine.connect() as connection:
        print("Successfully connected to MySQL database!")
except Exception as e:
    print("MySQL connection failed. Falling back to SQLite for development.")
    SQLALCHEMY_DATABASE_URL = "sqlite:///./banking_credit_risk.db"
    engine = create_engine(
        SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
    )

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

# Dependency to get the DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
