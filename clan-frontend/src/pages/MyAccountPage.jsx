import React, { useState, useContext, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { peruLocations } from '../data/locations';
import './MyAccountPage.css';
import AddPaymentModal from '../components/AddPaymentModal';
import { FaCcVisa, FaCcMastercard } from 'react-icons/fa';
import { FiPlus } from 'react-icons/fi';

// --- Componente para la sección MIS DATOS (VERSIÓN FINAL COMPLETA) ---
const MyData = ({ currentUser }) => {
  const [isEditing, setIsEditing] = useState(false);
  // Inicializa formData directamente con currentUser
  const [formData, setFormData] = useState({
    nombreCompleto: currentUser?.nombreCompleto || '',
    email: currentUser?.email || '',
    dni: currentUser?.dni || '',
    direccion: currentUser?.direccion || '',
    departamento: currentUser?.departamento || '',
    provincia: currentUser?.provincia || '',
    distrito: currentUser?.distrito || '',
  });
  const [provinces, setProvinces] = useState([]);
  const [districts, setDistricts] = useState([]);
  const { updateUser, currentUser: contextUser } = useContext(AuthContext); // Obtenemos el usuario del contexto

  // Efecto para cargar provincias cuando cambia el departamento en formData
  useEffect(() => {
    let selectedProvinces = [];
    if (formData.departamento && peruLocations[formData.departamento]) {
      selectedProvinces = Object.keys(peruLocations[formData.departamento]);
    }
    setProvinces(selectedProvinces);
  }, [formData.departamento]);

  // Efecto para cargar distritos cuando cambia la provincia o departamento en formData
  useEffect(() => {
    let selectedDistricts = [];
    if (formData.departamento && formData.provincia && peruLocations[formData.departamento]?.[formData.provincia]) {
      selectedDistricts = peruLocations[formData.departamento][formData.provincia];
    }
    setDistricts(selectedDistricts);
  }, [formData.departamento, formData.provincia]);

  // Efecto para *inicializar* los selectores cuando entramos en modo edición
  useEffect(() => {
    if (isEditing && currentUser?.departamento) {
      const initialProvinces = Object.keys(peruLocations[currentUser.departamento] || {});
      setProvinces(initialProvinces);
      if (currentUser.provincia && peruLocations[currentUser.departamento]?.[currentUser.provincia]) {
        const initialDistricts = peruLocations[currentUser.departamento][currentUser.provincia];
        setDistricts(initialDistricts);
      }
    }
    // Sincroniza el formulario si currentUser cambia (ej. después de guardar)
    if (!isEditing && currentUser) {
      setFormData({
        nombreCompleto: currentUser.nombreCompleto || '',
        email: currentUser.email || '',
        dni: currentUser.dni || '',
        direccion: currentUser.direccion || '',
        departamento: currentUser.departamento || '',
        provincia: currentUser.provincia || '',
        distrito: currentUser.distrito || '',
      });
    }
  }, [isEditing, currentUser]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevFormData => {
      const newFormData = { ...prevFormData, [name]: value };
      if (name === "departamento") {
        newFormData.provincia = ''; newFormData.distrito = '';
      } else if (name === "provincia") {
        newFormData.distrito = '';
      }
      return newFormData;
    });
  };

  // ¡FUNCIÓN handleSave IMPLEMENTADA CON FETCH!
  const handleSave = async () => {
    const token = contextUser?.token; // Obtenemos el token desde el contexto
    if (!token) {
      alert("Error: No estás autenticado. Inicia sesión de nuevo.");
      return;
    }

    console.log('PASO 1: Clic en Guardar. Datos a enviar:', formData);
    
    try {
      const response = await fetch('http://localhost:8080/api/users/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` // ¡AQUÍ ESTÁ LA LLAVE!
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const updatedUserFromServer = await response.json();
        console.log('PASO 2: Backend respondió OK. Usuario actualizado:', updatedUserFromServer);
        
        updateUser(updatedUserFromServer); // Llama a la función del AuthContext
        
        setIsEditing(false);
        alert("¡Perfil actualizado con éxito!");
      } else {
        const errorText = await response.text();
        console.error("PASO 2 (ERROR): Backend respondió con error:", errorText);
        alert(`Error al guardar: ${errorText}`);
      }
    } catch (error) {
      console.error("PASO 2 (ERROR): Falla de conexión:", error);
      alert("Error de conexión al guardar el perfil. Inténtalo de nuevo.");
    }
  };

  const handleCancelEdit = () => {
     setFormData({ // Restaura desde currentUser
        nombreCompleto: currentUser?.nombreCompleto || '',
        email: currentUser?.email || '',
        dni: currentUser?.dni || '',
        direccion: currentUser?.direccion || '',
        departamento: currentUser?.departamento || '',
        provincia: currentUser?.provincia || '',
        distrito: currentUser?.distrito || '',
      });
     setIsEditing(false);
  };

  return (
    <div className="account-content-section">
      <h3>Mis Datos Personales</h3>
      {/* ¡AQUÍ ESTÁ EL JSX QUE FALTABA! */}
      <div className="user-data-grid">
        <div className="data-item"><label>Nombre Completo</label>{isEditing ? <input type="text" name="nombreCompleto" value={formData.nombreCompleto} onChange={handleChange} /> : <p>{currentUser?.nombreCompleto || 'No especificado'}</p>}</div>
        <div className="data-item"><label>Correo Electrónico</label>{isEditing ? <input type="email" name="email" value={formData.email} onChange={handleChange} /> : <p>{currentUser?.email || 'No especificado'}</p>}</div>
        <div className="data-item"><label>DNI</label>{isEditing ? <input type="text" name="dni" value={formData.dni} onChange={handleChange} /> : <p>{currentUser?.dni || 'No especificado'}</p>}</div>
        <div className="data-item grid-full-width"><label>Dirección</label>{isEditing ? <input type="text" name="direccion" value={formData.direccion} onChange={handleChange} /> : <p>{currentUser?.direccion || 'No especificado'}</p>}</div>
        <div className="data-item"><label>Departamento</label>{isEditing ? <select name="departamento" value={formData.departamento} onChange={handleChange}><option value="">Selecciona...</option>{Object.keys(peruLocations).map(dep => <option key={dep} value={dep}>{dep}</option>)}</select> : <p>{currentUser?.departamento || 'No especificado'}</p>}</div>
        <div className="data-item"><label>Provincia</label>{isEditing ? <select name="provincia" value={formData.provincia} onChange={handleChange} disabled={!formData.departamento}><option value="">Selecciona...</option>{provinces.map(prov => <option key={prov} value={prov}>{prov}</option>)}</select> : <p>{currentUser?.provincia || 'No especificado'}</p>}</div>
        <div className="data-item"><label>Distrito</label>{isEditing ? <select name="distrito" value={formData.distrito} onChange={handleChange} disabled={!formData.provincia}><option value="">Selecciona...</option>{districts.map(dist => <option key={dist} value={dist}>{dist}</option>)}</select> : <p>{currentUser?.distrito || 'No especificado'}</p>}</div>
      </div>
      <div className="edit-buttons-container">
        {isEditing ? (
          <>
            <button className="edit-profile-btn save-btn" onClick={handleSave}>Guardar Cambios</button>
            <button className="edit-profile-btn cancel-btn" onClick={handleCancelEdit}>Cancelar</button>
          </>
        ) : (
          <button className="edit-profile-btn" onClick={() => setIsEditing(true)}>Editar Perfil</button>
        )}
      </div>
    </div>
  );
};

// --- Componente para la sección MÉTODOS DE PAGO (IMPLEMENTADO) ---
const PaymentMethods = () => {
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const { currentUser } = useContext(AuthContext);

  const fetchMethods = async () => {
    if (!currentUser?.token) { setLoading(false); return; }
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8080/api/metodos-pago', {
        headers: { 'Authorization': `Bearer ${currentUser.token}` }
      });
      if (response.ok) setCards(await response.json());
    } catch (err) { console.error("Error fetching payment methods:", err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchMethods(); }, [currentUser]);

  const handleSaveCard = async (formData) => {
    try {
      const response = await fetch('http://localhost:8080/api/metodos-pago', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${currentUser.token}`
        },
        body: JSON.stringify(formData)
      });
      if (response.ok) {
        await fetchMethods();
        setShowModal(false);
      } else {
        alert("Error al guardar la tarjeta.");
      }
    } catch (err) { alert("Error de conexión al guardar."); }
  };

  const handleDeleteCard = async (cardId) => {
    if (!window.confirm("¿Estás seguro?")) return;
    try {
      const response = await fetch(`http://localhost:8080/api/metodos-pago/${cardId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${currentUser.token}` }
      });
      if (response.ok) await fetchMethods();
      else alert("Error al eliminar la tarjeta.");
    } catch (err) { alert("Error de conexión."); }
  };

  if (loading) return <div className="account-content-section"><p>Cargando...</p></div>;

  return (
    <div className="account-content-section">
      <h3>Métodos de Pago</h3>
      <div className="payment-methods-grid">
        {cards.map(card => (
          <div key={card.id} className="payment-card">
            <div className="card-icon-logo">
              {card.tipoTarjeta?.toLowerCase() === 'visa' && <FaCcVisa />}
              {card.tipoTarjeta?.toLowerCase() === 'mastercard' && <FaCcMastercard />}
            </div>
            <p className="card-number">**** **** **** {card.ultimosCuatro}</p>
            <p className="card-name">{card.nombreTitular}</p>
            <div className="card-footer">
              <span className="card-expiry">Expira: {card.fechaExpiracion}</span>
              <button className="remove-card-btn" onClick={() => handleDeleteCard(card.id)}>
                Eliminar
              </button>
            </div>
          </div>
        ))}

        {}
        <button className="add-card-box" onClick={() => setShowModal(true)}>
          <FiPlus className="add-card-icon" />
          <span>Añadir Nueva Tarjeta</span>
        </button>
      </div>

      {showModal && (
        <AddPaymentModal 
          onClose={() => setShowModal(false)}
          onSave={handleSaveCard}
        />
      )}
    </div>
  );
};

// --- Componente para la sección MIS PEDIDOS ---
const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const { currentUser } = useContext(AuthContext);

  useEffect(() => {
    const fetchOrders = async () => {
        if (!currentUser?.token) { setLoading(false); return; }
        setLoading(true);
        try {
            const response = await fetch('http://localhost:8080/api/pedidos', {
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${currentUser.token}` 
                }
            });
            if (response.ok) {
                const data = await response.json();
                setOrders(data);
            } else {
                 console.error("Error al obtener pedidos:", await response.text());
            }
        } catch (err) { console.error("Error de conexión:", err); }
        finally { setLoading(false); }
    };
    fetchOrders();
  }, [currentUser]);

  if (loading) return <div className="account-content-section"><p>Cargando pedidos...</p></div>;

  return (
    <div className="account-content-section">
      <h3>Mis Pedidos</h3>
      {orders.length === 0 ? (
        <div className="placeholder-box">
          <p>Aún no has realizado ningún pedido.</p>
          <Link to="/productos" className="shop-now-btn">
            Comprar Ahora
          </Link>
        </div>
      ) : (
        <div className="orders-table-container">
          <table>
            <thead>
              <tr>
                <th>ID de Pedido</th>
                <th>Fecha</th>
                <th>Total</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(order => (
                <tr key={order.id}>
                  <td>{`CLAN-${order.id}`}</td>
                  <td>{new Date(order.fechaPedido).toLocaleDateString()}</td>
                  <td>S/. {order.total.toFixed(2)}</td>
                  <td><span className={`order-status ${order.estado?.toLowerCase()}`}>{order.estado}</span></td>
                  <td><button className="view-order-btn">Ver Detalles</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

// --- Componente Principal de la Página ---
function MyAccountPage() {
  const { currentUser } = useContext(AuthContext);
  const [activeSection, setActiveSection] = useState('mis-datos');
  const navigate = useNavigate();

  if (!currentUser) {
    return <div className="container" style={{ textAlign: 'center', padding: '5rem' }}><h1>Cargando...</h1></div>;
  }

  const renderSection = () => {
    switch (activeSection) {
      case 'metodos-pago': return <PaymentMethods />;
      case 'mis-pedidos': return <MyOrders />;
      default: return <MyData currentUser={currentUser.usuario} />;
    }
  };

  return (
    <div className="container my-account-container">
      <div className="my-account-header">
        <h1>Mi Cuenta</h1>
        <button className="back-button" onClick={() => navigate('/')}>&larr; Volver a la Tienda</button>
      </div>
      <div className="account-layout">
        <aside className="account-sidebar">
          <ul>
            <li className={activeSection === 'mis-datos' ? 'active' : ''} onClick={() => setActiveSection('mis-datos')}>Mis Datos</li>
            <li className={activeSection === 'metodos-pago' ? 'active' : ''} onClick={() => setActiveSection('metodos-pago')}>Métodos de Pago</li>
            <li className={activeSection === 'mis-pedidos' ? 'active' : ''} onClick={() => setActiveSection('mis-pedidos')}>Mis Pedidos</li>
          </ul>
        </aside>
        <main className="account-content">
          {renderSection()}
        </main>
      </div>
    </div>
  );
}
export default MyAccountPage;