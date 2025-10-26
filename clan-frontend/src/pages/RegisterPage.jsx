import React from 'react';
// Lógica de conexión a API pendiente

function RegisterPage() {
  return (
    <div className="container auth-container">
      <h1>Crear Cuenta</h1>
      <form className="auth-form">
        <input type="text" placeholder="Nombre de Usuario" required />
        <input type="password" placeholder="Contraseña" required />
        <button type="submit">REGISTRARME</button>
      </form>
    </div>
  );
}
export default RegisterPage;