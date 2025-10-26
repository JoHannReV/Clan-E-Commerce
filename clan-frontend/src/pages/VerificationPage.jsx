import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import './VerificationPage.css'; // Crearemos este CSS

function VerificationPage() {
  const [searchParams] = useSearchParams();
  const [message, setMessage] = useState('Verificando tu cuenta...');
  const [isError, setIsError] = useState(false);
  const navigate = useNavigate();
  const token = searchParams.get('token');

  useEffect(() => {
    if (!token) {
      setMessage('Token inválido o faltante.');
      setIsError(true);
      return;
    }

    const verifyAccount = async () => {
      try {
        const response = await fetch(`http://localhost:8080/api/auth/verify?token=${token}`);
        const resultText = await response.text();
        if (response.ok) {
          setMessage(resultText);
          setIsError(false);
          // Redirige al login después de unos segundos
          setTimeout(() => {
            navigate('/login');
          }, 3000); 
        } else {
          setMessage(resultText);
          setIsError(true);
        }
      } catch (error) {
        setMessage('Error de conexión al verificar la cuenta.');
        setIsError(true);
      }
    };

    verifyAccount();
  }, [token, navigate]);

  return (
    <div className="verification-container container">
      <h1 className={isError ? 'error-message' : 'success-message'}>{message}</h1>
      {!isError && <p>Serás redirigido al inicio de sesión en breve...</p>}
      {isError && <Link to="/login" className="back-to-login-btn">Volver a Intentar</Link>}
    </div>
  );
}

export default VerificationPage;