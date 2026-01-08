import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/LoginPage';

// 1. Composant de Protection (Semaine 9)
// Ce composant vérifie si le token existe dans le localStorage
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('userToken');
  
  // Si pas de token, on redirige vers /login (Utilisation de Navigate - Semaine 9)
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

// 2. Petit composant Navbar pour la déconnexion
const Navbar = () => {
  const token = localStorage.getItem('userToken');
  const handleLogout = () => {
    localStorage.removeItem('userToken');
    window.location.href = '/login'; // Redirection simple
  };

  return (
    <nav className="navbar">
      <Link to="/">Mes Contacts</Link>
      {token ? (
        <button onClick={handleLogout} className="btn-logout">Déconnexion</button>
      ) : (
        <Link to="/login">Connexion</Link>
      )}
    </nav>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Navbar /> {/* La navbar s'affiche sur toutes les pages */}
      <Routes>
        {/* Route "/" protégée : Seuls les utilisateurs connectés voient les contacts */}
        <Route 
          path="/" 
          element={
            <ProtectedRoute>
              <ContactPage />
            </ProtectedRoute>
          } 
        />
        
        {/* Route publique */}
        <Route path="/login" element={<LoginPage />} />

        {/* Redirection automatique pour les routes inconnues */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;