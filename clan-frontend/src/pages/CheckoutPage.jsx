import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import './CheckoutPage.css';
import { FaCcVisa, FaCcMastercard } from 'react-icons/fa'; // Importa iconos de tarjetas

const storeLocations = ["Tienda Miraflores", "Tienda San Isidro", "Tienda Centro Cívico"];

function CheckoutPage() {
  const { cartItems, clearCart } = useContext(CartContext);
  const { currentUser } = useContext(AuthContext);
  const navigate = useNavigate();
  
  const [deliveryMethod, setDeliveryMethod] = useState('envio');
  const [selectedStore, setSelectedStore] = useState('');
  const [formData, setFormData] = useState({
      email: currentUser?.usuario?.email || '',
      nombreCompleto: currentUser?.usuario?.nombreCompleto || '',
      direccion: currentUser?.usuario?.direccion || '',
      ciudad: `${currentUser?.usuario?.distrito || ''}, ${currentUser?.usuario?.provincia || ''}`
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // --- ¡NUEVA LÓGICA DE MÉTODOS DE PAGO! ---
  const [paymentMethod, setPaymentMethod] = useState('new'); // 'new' o el ID de una tarjeta guardada
  const [savedCards, setSavedCards] = useState([]);
  const [newCardData, setNewCardData] = useState({
    tipoTarjeta: 'Visa', ultimosCuatro: '', fechaExpiracion: '', nombreTitular: ''
  });

  useEffect(() => {
    // Cargar las tarjetas guardadas del usuario al montar la página
    const fetchMethods = async () => {
      if (!currentUser?.token) return;
      try {
        const response = await fetch('http://localhost:8080/api/metodos-pago', {
          headers: { 'Authorization': `Bearer ${currentUser.token}` }
        });
        if (response.ok) {
          const data = await response.json();
          setSavedCards(data);
          // Si hay tarjetas, selecciona la primera por defecto
          if (data.length > 0) {
            setPaymentMethod(data[0].id.toString());
          }
        }
      } catch (err) { console.error("Error fetching payment methods:", err); }
    };
    fetchMethods();
  }, [currentUser]); // Depende del usuario
  // --- FIN DE LA NUEVA LÓGICA ---

  const subtotal = cartItems.reduce((sum, item) => sum + item.precio * item.quantity, 0);
  const shippingCost = deliveryMethod === 'envio' ? 13.00 : 0;
  const total = subtotal + shippingCost;

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleCardChange = (e) => setNewCardData({ ...newCardData, [e.target.name]: e.target.value });

  const handleFinalizePurchase = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    const token = currentUser?.token;
    if (!token) {
      setError("Error de autenticación. Por favor, inicia sesión de nuevo.");
      setLoading(false);
      return;
    }

    // Si el usuario quiere guardar la tarjeta nueva, la guardamos primero
    if (paymentMethod === 'new-and-save') {
      try {
        await fetch('http://localhost:8080/api/metodos-pago', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
          body: JSON.stringify(newCardData)
        });
      } catch (err) { console.error("No se pudo guardar la tarjeta, pero se procederá con el pago."); }
    }

    const orderData = {
      items: cartItems.map(item => ({ 
          variante: { id: item.id },
          cantidad: item.quantity, 
          precioUnitario: item.precio 
      })),
      metodoEntrega: deliveryMethod,
      tiendaRecojo: deliveryMethod === 'recojo' ? selectedStore : null,
      nombreCompletoEnvio: deliveryMethod === 'envio' ? formData.nombreCompleto : null,
      direccionEnvio: deliveryMethod === 'envio' ? formData.direccion : null,
      ciudadEnvio: deliveryMethod === 'envio' ? formData.ciudad : null,
      emailContacto: formData.email,
      total: total,
      subtotal: subtotal,
      costoEnvio: shippingCost
    };

    try {
      const response = await fetch('http://localhost:8080/api/pedidos', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(orderData)
      });

      if (response.ok) {
        const createdOrder = await response.json();
        clearCart();
        navigate('/confirmacion', { state: { orderDetails: createdOrder } });
      } else {
        const errorText = await response.text();
        setError(errorText || 'Error al crear el pedido.');
      }
    } catch (err) {
      setError('Error de conexión al crear el pedido.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container checkout-container">
      <h1>Finalizar Compra</h1>
      <div className="checkout-layout">
        <div className="checkout-form-container">
          <form className="checkout-form" onSubmit={handleFinalizePurchase}>
            
            {/* ... (Sección de Método de Entrega y Detalles de Envío se quedan igual) ... */}
            <div className="form-section delivery-method">
              <h2>Método de Entrega</h2>
              <div className="radio-group">
                <label className={deliveryMethod === 'envio' ? 'selected' : ''}>
                  <input type="radio" name="deliveryMethod" value="envio" checked={deliveryMethod === 'envio'} onChange={(e) => setDeliveryMethod(e.target.value)} />
                  Envío a Domicilio (+ S/ 13.00)
                </label>
                <label className={deliveryMethod === 'recojo' ? 'selected' : ''}>
                  <input type="radio" name="deliveryMethod" value="recojo" checked={deliveryMethod === 'recojo'} onChange={(e) => setDeliveryMethod(e.target.value)} />
                  Recojo en Tienda (Gratis)
                </label>
              </div>
            </div>
            {deliveryMethod === 'envio' && (
              <>
                <div className="form-section">
                  <h2>Información de Contacto</h2>
                  <input type="email" name="email" placeholder="Correo Electrónico" value={formData.email} onChange={handleChange} required />
                </div>
                <div className="form-section">
                  <h2>Dirección de Envío</h2>
                  <input type="text" name="nombreCompleto" placeholder="Nombre Completo" value={formData.nombreCompleto} onChange={handleChange} required />
                  <input type="text" name="direccion" placeholder="Dirección" value={formData.direccion} onChange={handleChange} required />
                  <input type="text" name="ciudad" placeholder="Ciudad / Distrito / Provincia / Departamento" value={formData.ciudad} onChange={handleChange} required />
                </div>
              </>
            )}
            {deliveryMethod === 'recojo' && (
              <div className="form-section">
                <h2>Selecciona Tienda de Recojo</h2>
                <select value={selectedStore} onChange={(e) => setSelectedStore(e.target.value)} required>
                  <option value="">-- Elige una tienda --</option>
                  {storeLocations.map(store => <option key={store} value={store}>{store}</option>)}
                </select>
              </div>
            )}

            {/* --- SECCIÓN DE PAGO MEJORADA --- */}
            <div className="form-section">
              <h2>Método de Pago</h2>
              
              <div className="payment-options">
                {savedCards.map(card => (
                  <label key={card.id} className={`radio-card ${paymentMethod === card.id.toString() ? 'selected' : ''}`}>
                    <input 
                      type="radio" 
                      name="paymentMethod" 
                      value={card.id.toString()}
                      checked={paymentMethod === card.id.toString()}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                    />
                    <div className="card-details">
                      {card.tipoTarjeta?.toLowerCase() === 'visa' && <FaCcVisa className="card-logo" />}
                      {card.tipoTarjeta?.toLowerCase() === 'mastercard' && <FaCcMastercard className="card-logo" />}
                      <span>**** {card.ultimosCuatro}</span>
                      <span>Exp: {card.fechaExpiracion}</span>
                    </div>
                  </label>
                ))}
                
                <label className={`radio-card ${paymentMethod === 'new' || paymentMethod === 'new-and-save' ? 'selected' : ''}`}>
                  <input 
                    type="radio" 
                    name="paymentMethod" 
                    value="new"
                    checked={paymentMethod === 'new' || paymentMethod === 'new-and-save'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <div className="card-details">
                    <span>Usar una nueva tarjeta</span>
                  </div>
                </label>
              </div>

              {/* Formulario de Nueva Tarjeta (condicional) */}
              {(paymentMethod === 'new' || paymentMethod === 'new-and-save') && (
                <div className="new-card-form">
                  <input type="text" name="nombreTitular" placeholder="Nombre en la Tarjeta" onChange={handleCardChange} required={paymentMethod.startsWith('new')} />
                  <input type="text" name="ultimosCuatro" placeholder="Número de Tarjeta (solo 4 últimos dígitos)" maxLength="4" onChange={handleCardChange} required={paymentMethod.startsWith('new')} />
                  <div className="payment-details-grid">
                    <input type="text" name="fechaExpiracion" placeholder="MM/AA" maxLength="5" onChange={handleCardChange} required={paymentMethod.startsWith('new')} />
                    <input type="text" name="cvc" placeholder="CVC" maxLength="3" required={paymentMethod.startsWith('new')} />
                  </div>
                  <select name="tipoTarjeta" value={newCardData.tipoTarjeta} onChange={handleCardChange}>
                    <option value="Visa">Visa</option>
                    <option value="MasterCard">MasterCard</option>
                  </select>
                  
                  <div className="save-card-check">
                    <input 
                      type="checkbox" 
                      id="save-card"
                      checked={paymentMethod === 'new-and-save'}
                      onChange={(e) => setPaymentMethod(e.target.checked ? 'new-and-save' : 'new')}
                    />
                    <label htmlFor="save-card">Guardar esta tarjeta para futuras compras</label>
                  </div>
                </div>
              )}
            </div>

            <button type="submit" className="finalize-btn" disabled={loading}>
              {loading ? <div className="loading-spinner"></div> : `FINALIZAR COMPRA (S/ ${total.toFixed(2)})`}
            </button>
            {error && <p className="checkout-error">{error}</p>}
          </form>
        </div>
        
        {/* --- RESUMEN DE ORDEN --- */}
        <div className="order-summary-container">
          <h3>Resumen de tu Orden</h3>
          <div className="summary-items">
            {cartItems.map(item => (
              <div key={item.id} className="summary-item">
                <img src={item.imagenUrl} alt={item.nombre} />
                <div className="summary-item-info">
                  <span>{item.nombre}</span>
                  <span>Cantidad: {item.quantity}</span>
                </div>
                <span>S/ {(item.precio * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="summary-section border-top"><span>Subtotal</span><span>S/ {subtotal.toFixed(2)}</span></div>
          <div className="summary-section"><span>Envío</span><span>S/ {shippingCost.toFixed(2)}</span></div>
          <div className="summary-total border-top"><strong>Total</strong><strong>S/ {total.toFixed(2)}</strong></div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;