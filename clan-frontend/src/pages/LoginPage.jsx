import React from 'react';
// ¡Añadiremos la lógica para conectar con la API más adelante!
// Por ahora, solo es la estructura visual.

function LoginPage() {
  return (
    <div className="container auth-container">
      <h1>Iniciar Sesión</h1>
      <form className="auth-form">
        <input type="text" placeholder="Nombre de Usuario" required />
        <input type="password" placeholder="Contraseña" required />
        <button type="submit">INGRESAR</button>
      </form>
    </div>
  );
}
export default LoginPage;