

import { useState, useEffect } from 'react';
import { Login, Register } from './components/Auth';
import { Dashboard } from './components/Dashboard';
import { getCurrentUser } from './services/localStorage';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('login');
  const [loading, setLoading] = useState(true);

  // Verificar si hay usuario guardado al cargar la app
  useEffect(() => {
    const savedUser = getCurrentUser();
    if (savedUser) {
      setUser(savedUser);
      setCurrentPage('dashboard');
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    setCurrentPage('dashboard');
  };

  const handleRegister = (userData) => {
    setUser(userData);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('login');
  };

  if (loading) {
    return <div className="loading">Cargando...</div>;
  }

  if (!user) {
    return (
      <div>
        {currentPage === 'login' ? (
          <Login onLogin={handleLogin} />
        ) : (
          <Register onRegister={handleRegister} />
        )}
        <button 
          className="toggle-auth"
          onClick={() => setCurrentPage(currentPage === 'login' ? 'register' : 'login')}
        >
          {currentPage === 'login' ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}
        </button>
      </div>
    );
  }

  return <Dashboard user={user} onLogout={handleLogout} />;
}

export default App;
