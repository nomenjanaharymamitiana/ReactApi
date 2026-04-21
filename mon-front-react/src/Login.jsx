import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; // 1. On utilise useNavigate (minuscule)

const Login = () => {
  const [nom, setNom] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  
  const navigate = useNavigate(); // 2. Initialisation du hook

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:8000/login", {
        Nom: nom,
        mot_de_passe: password
      });

      if (response.data.Message === "Ok") {
        setMessage(`Bienvenue ${response.data.User} !`);
        // 3. Redirection automatique vers /home
        navigate("/home"); 
      } else {
        setMessage("Erreur : " + response.data.Detail);
      }
    } catch (error) {
      setMessage("Erreur de connexion au serveur");
      console.error(error);
    }
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleLogin} style={styles.form}>
        <h2>Connexion</h2>
        <input
          type="text"
          placeholder="Nom d'utilisateur"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          style={styles.input}
          required
        />
        <input
          type="password"
          placeholder="Mot de passe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          required
        />
        <button type="submit" style={styles.button}>Se connecter</button>
        {message && <p style={styles.message}>{message}</p>}
      </form>
    </div>
  );
};

const styles = {
  container: { display: 'flex', justifyContent: 'center', marginTop: '50px' },
  form: { display: 'flex', flexDirection: 'column', width: '300px', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' },
  input: { margin: '10px 0', padding: '10px' },
  button: { padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', cursor: 'pointer' },
  message: { marginTop: '15px', color: 'blue', textAlign: 'center' }
};

export default Login;
