import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Home = () => {
  const navigate = useNavigate();
  const [notes, setNotes] = useState([]);

  // 1. Fonction de déconnexion
  const handleLogout = () => {
    // Ici, on pourrait supprimer un token si vous en utilisiez un
    navigate('/'); 
  };

  // 2. Charger les notes au démarrage
  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const response = await axios.get("http://localhost:8000/Read/");
        setNotes(response.data);
      } catch (error) {
        console.error("Erreur lors du chargement des notes", error);
      }
    };
    fetchNotes();
  }, []);

  return (
    <div style={styles.page}>
      {/* Barre de Navigation */}
      <nav style={styles.navbar}>
        <h2 style={styles.logo}>Mon App</h2>
        <ul style={styles.navLinks}>
          <li style={styles.navItem}>Accueil</li>
          <li style={styles.navItem}>Profil</li>
          <li>
            <button onClick={handleLogout} style={styles.logoutBtn}>
              Déconnexion
            </button>
          </li>
        </ul>
      </nav>

      {/* Contenu Principal */}
      <main style={styles.content}>
        <h1>Bienvenue sur votre tableau de bord</h1>
        
        <section style={styles.section}>
          <h3>Mes Notes Récentes</h3>
          <div style={styles.grid}>
            {notes.length > 0 ? (
              notes.map((note) => (
                <div key={note.id} style={styles.card}>
                  <h4>{note.titre}</h4>
                  <p>{note.contenu}</p>
                </div>
              ))
            ) : (
              <p>Aucune note trouvée.</p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};

// Styles CSS-in-JS
const styles = {
  page: {
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f4f7f6',
    minHeight: '100vh',
  },
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 40px',
    backgroundColor: '#2c3e50',
    color: 'white',
    height: '60px',
  },
  logo: { fontSize: '20px' },
  navLinks: {
    display: 'flex',
    listStyle: 'none',
    alignItems: 'center',
    gap: '20px',
  },
  navItem: { cursor: 'pointer', opacity: 0.8 },
  logoutBtn: {
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '8px 15px',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  content: { padding: '40px' },
  section: { marginTop: '30px' },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '20px',
    marginTop: '20px',
  },
  card: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
  },
};

export default Home;
