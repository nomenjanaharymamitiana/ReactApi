from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

url_database = "postgresql://myuser:allerenavant2006@localhost:5432/gestion_note"
engine = create_engine(url_database)
sessionLocal = sessionmaker(autocommit = False , autoflush = False , bind = engine)
Base = declarative_base()

def get_db():
    db = sessionLocal()
    try:
        yield db
    finally:
        db.close()    