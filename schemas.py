from pydantic import BaseModel

# 1. Schéma de base (ce qui est commun à tout le monde)
class NoteBase(BaseModel):
    titre: str
    contenu: str

# 2. Schéma pour la CRÉATION (React envoie ceci)
# On n'inclut PAS l'id ici car il est généré par la DB
class NoteCreate(NoteBase):
    pass

# 3. Schéma pour la LECTURE (FastAPI renvoie ceci)
# On ajoute l'id au schéma de base
class NoteRead(NoteBase):
    id: int

    class Config:
        # Permet de lire les objets SQLAlchemy directement
        from_attributes = True 
class UserBase(BaseModel):
    Nom:str
    mot_de_passe: str
class UserCreate(UserBase):
    pass
    class Config:
        from_attributes = True