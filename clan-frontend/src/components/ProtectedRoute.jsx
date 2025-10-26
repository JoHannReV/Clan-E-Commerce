import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

function ProtectedRoute({ children }) {
  const { currentUser } = useContext(AuthContext);

  if (!currentUser) {
    // Si no hay usuario, lo redirigimos a la página de login
    return <Navigate to="/login" />;
  }

  // Si hay usuario, le permitimos ver la página que pidió
  return children;
}
export default ProtectedRoute;