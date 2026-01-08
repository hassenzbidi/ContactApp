import { useState } from 'react';
import { login } from '../services/authService';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
    const [credentials, setCredentials] = useState({ email: '', password: '' });
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
      e.preventDefault();
      try {
        await login(credentials);
        navigate('/'); // Redirection vers les contacts après succès
      } catch (err) {
        alert("Identifiants incorrects");
      }
    };

    return (
      <div className="container">
        <div className="card" style={{ maxWidth: '400px', margin: 'auto' }}>
          <h2>Connexion</h2>
          <form className="form" onSubmit={handleSubmit}>
            <input type="email" placeholder="Email" required 
              onChange={e => setCredentials({...credentials, email: e.target.value})} />
            <input type="password" placeholder="Mot de passe" required 
              onChange={e => setCredentials({...credentials, password: e.target.value})} />
            <button className="btn-primary">Se connecter</button>
          </form>
        </div>
      </div>
    );
};

export default LoginPage;