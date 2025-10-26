import React, { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (authData) => {
    localStorage.setItem("user", JSON.stringify(authData));
    setCurrentUser(authData);
  };

  const logout = () => {
    localStorage.removeItem("user");
    setCurrentUser(null);
  };

  // ¡FUNCIÓN updateUser IMPLEMENTADA Y CORREGIDA!
  const updateUser = (updatedUserData) => {
    // Mantiene el token, pero actualiza los datos del usuario
    const updatedAuthData = { 
      ...currentUser, 
      usuario: { ...currentUser.usuario, ...updatedUserData } 
    }; 
    localStorage.setItem("user", JSON.stringify(updatedAuthData));
    setCurrentUser(updatedAuthData);
  };

  const value = {
    currentUser,
    login,
    logout,
    updateUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}