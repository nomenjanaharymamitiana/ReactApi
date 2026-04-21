from sqlalchemy import Column , Integer , String
from database import Base


class Note(Base):
    __tablename__ = "notes"
    id = Column(Integer , primary_key = True , index = True)
    titre = Column(String)
    contenu = Column(String)
class User(Base):
    __tablename__ = "user"
    id =  Column(Integer, primary_key= True , index=True)
    Nom= Column(String)
    mot_de_passe = Column(String)