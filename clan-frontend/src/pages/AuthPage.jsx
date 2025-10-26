import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { peruLocations } from '../data/locations';
import './AuthPage.css';

function AuthPage() {
  const [isRegistering, setIsRegistering] = useState(false);
  const [formData, setFormData] = useState({
    username: '', password: '', email: '', nombreCompleto: '',
    dni: '', direccion: '', departamento: '', provincia: '', distrito: ''
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [provinces, setProvinces] = useState([]);
  const [districts, setDistricts] = useState([]);
  
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    const newFormData = { ...formData, [name]: value };
    if (name === "departamento") {
      const selectedProvinces = value ? Object.keys(peruLocations[value] || {}) : [];
      setProvinces(selectedProvinces);
      setDistricts([]);
      newFormData.provincia = '';
      newFormData.distrito = '';
    }
    if (name === "provincia") {
      const selectedDistricts = value ? peruLocations[formData.departamento]?.[value] || [] : [];
      setDistricts(selectedDistricts);
      newFormData.distrito = '';
    }
    setFormData(newFormData);
  };

  // --- FUNCIÓN handleSubmit CON MANEJO DE ERRORES MEJORADO ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    // --- LÓGICA PARA LOGIN ---
    if (!isRegistering) {
      try {
        const response = await fetch('http://localhost:8080/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: formData.username, password: formData.password })
        });
        
        if (response.ok) {
          const authData = await response.json(); 
          login(authData);
          navigate('/');
        } else {
          // Si el backend responde con un error (401, 404, 500, etc.)
          const errorMessage = await response.text();
          console.error("Error de login (Respuesta no OK):", response.status, errorMessage);
          setError(errorMessage);
        }
      } catch (err) {
        // Si hay un error de red (backend apagado) o un error al procesar el JSON
        console.error("Error detallado de login (Catch):", err);
        let errorMsg = 'Error de conexión. Revisa que el backend esté corriendo.';
        if (err instanceof SyntaxError) {
           errorMsg = "Error: El backend no respondió con un JSON válido.";
        }
        setError(errorMsg);
      } finally { 
        setLoading(false); 
      }
      return;
    }

    // --- LÓGICA PARA REGISTRO ---
    try {
      const response = await fetch('http://localhost:8080/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const resultText = await response.text();
      
      if (response.ok) {
        alert(resultText); 
        setIsRegistering(false);
        setFormData({ 
            username: '', password: '', email: '', nombreCompleto: '',
            dni: '', direccion: '', departamento: '', provincia: '', distrito: '' 
        }); 
        setProvinces([]); 
        setDistricts([]);
      } else {
        console.error("Error de Registro (Respuesta no OK):", response.status, resultText);
        setError(resultText);
      }
    } catch (err) { 
      console.error("Error detallado de registro (Catch):", err);
      setError('Error de conexión.');
    } finally { 
      setLoading(false); 
    }
  };

  return (
    <div className="auth-page-wrapper">
      <div className="auth-card">
        <div className="auth-header">
          <h2>{isRegistering ? 'Crear Cuenta' : 'Iniciar Sesión'}</h2>
          <p>
            {isRegistering ? '¿Ya tienes una cuenta?' : '¿No tienes una cuenta?'}
            <button
              type="button"
              onClick={() => {
                  setIsRegistering(!isRegistering);
                  setError(null);
                  setFormData({ username: '', password: '', email: '', nombreCompleto: '', dni: '', direccion: '', departamento: '', provincia: '', distrito: '' });
                  setProvinces([]);
                  setDistricts([]);
              }}
              className="toggle-auth-btn">
              {isRegistering ? 'Iniciar Sesión' : 'Regístrate'}
            </button>
          </p>
        </div>
        <form onSubmit={handleSubmit} className="auth-form">
          {error && <p className="auth-error">{error}</p>}
          {isRegistering && (
            <>
              <div className="form-grid">
                <input name="nombreCompleto" type="text" placeholder="Nombre Completo" value={formData.nombreCompleto} onChange={handleChange} required />
                <input name="email" type="email" placeholder="Correo Electrónico" value={formData.email} onChange={handleChange} required />
              </div>
              <div className="form-grid">
                <input name="dni" type="text" placeholder="DNI" value={formData.dni} onChange={handleChange} required />
                <input name="direccion" type="text" placeholder="Dirección de Envío" value={formData.direccion} onChange={handleChange} required />
              </div>
              <select name="departamento" value={formData.departamento} onChange={handleChange} required>
                <option value="">Selecciona un Departamento</option>
                {Object.keys(peruLocations).map(dep => <option key={dep} value={dep}>{dep}</option>)}
              </select>
              {formData.departamento && (
                <select name="provincia" value={formData.provincia} onChange={handleChange} required>
                  <option value="">Selecciona una Provincia</option>
                  {provinces.map(prov => <option key={prov} value={prov}>{prov}</option>)}
                </select>
              )}
              {formData.provincia && (
                <select name="distrito" value={formData.distrito} onChange={handleChange} required>
                  <option value="">Selecciona un Distrito</option>
                  {districts.map(dist => <option key={dist} value={dist}>{dist}</option>)}
                </select>
              )}
            </>
          )}
          <div className="form-grid">
            <input name="username" type="text" placeholder="Nombre de Usuario" value={formData.username} onChange={handleChange} required />
            <input name="password" type="password" placeholder="Contraseña" value={formData.password} onChange={handleChange} required />
          </div>
          <button type="submit" className="auth-submit-btn" disabled={loading}>
            {loading ? 'Procesando...' : (isRegistering ? 'REGISTRARME' : 'INGRESAR')}
          </button>
        </form>
      </div>
    </div>
  );
}
export default AuthPage;