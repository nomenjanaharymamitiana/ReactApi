from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from fastapi.middleware.cors import CORSMiddleware

# Import de vos fichiers locaux
import models, schemas
from database import Base, engine, get_db 

# 1. UNE SEULE INSTANCE ICI
app = FastAPI()

# 2. CONFIGURATION CORS (Indispensable pour React)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Créer la table au démarrage
Base.metadata.create_all(bind=engine)

@app.get("/")
async def root():
    return {"Message": "Mon note"}

# Création d'une note 
@app.post("/Create/")
def create_note(post: schemas.NoteCreate, db: Session = Depends(get_db)):
    new = models.Note(titre=post.titre, contenu=post.contenu)
    db.add(new)
    db.commit()
    db.refresh(new)
    return new

# Lire les notes
@app.get("/Read/")
def read(db: Session = Depends(get_db)):
    resultat = db.query(models.Note).all()
    return resultat


#create User 
@app.post("/createUser/")
def createUser(post:schemas.UserCreate, db:Session=Depends(get_db)):
    new = models.User(Nom= post.Nom , mot_de_passe = post.mot_de_passe)
    db.add(new)
    db.commit()
    db.refresh(new)
    return new


@app.post("/login")
def login(post: schemas.UserCreate, db: Session = Depends(get_db)):
    # On cherche l'utilisateur qui a ce Nom ET ce mot_de_passe
    user = db.query(models.User).filter(
        models.User.Nom == post.Nom, 
        models.User.mot_de_passe == post.mot_de_passe
    ).first()

    if user:
        return {"Message": "Ok", "User": user.Nom}
    else:
        # Si rien n'est trouvé, on renvoie une erreur
        return {"Message": "Erreur", "Detail": "Identifiants incorrects"}
