import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './ProfileDropdown.css';

function ProfileDropdown() {
  const { currentUser, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  // Guardián por si algo falla (aunque ProtectedRoute debería manejarlo)
  if (!currentUser || !currentUser.usuario) return null;

  const handleLogout = () => {
    logout();      
    navigate('/login'); 
  };

  return (
    <div className="profile-dropdown">
      <div className="dropdown-header">
        {/* ¡CORRECCIÓN! Leemos desde currentUser.usuario */}
        <h4>Hola, {currentUser.usuario.username}</h4>
        <p>{currentUser.usuario.email || 'Email no disponible'}</p>
      </div>
      <ul>
        <li><Link to="/mi-cuenta">Mi Cuenta</Link></li>
        <li><Link to="/mi-cuenta">Mis Pedidos</Link></li>
        <li onClick={handleLogout} className="logout-btn">
          Salir
        </li>
      </ul>
    </div>
  );
}

export default ProfileDropdown;