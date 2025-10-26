import React from 'react';
import { useLocation, Link, Navigate } from 'react-router-dom';
import './OrderConfirmationPage.css';
import { FiCheckCircle } from 'react-icons/fi';

function OrderConfirmationPage() {
  const location = useLocation();
  const orderDetails = location.state?.orderDetails;

  if (!orderDetails) {
    return <Navigate to="/" replace />; 
  }

  // Desestructura los campos correctos (subtotal y costoEnvio ahora existen)
  const { id, items, subtotal, costoEnvio, total, metodoEntrega, nombreCompletoEnvio, direccionEnvio, ciudadEnvio, emailContacto, tiendaRecojo } = orderDetails;

  return (
    <div className="container confirmation-container">
      <FiCheckCircle className="success-icon" />
      <h1>¡Gracias por tu compra!</h1>
      <p className="order-id">Tu pedido #CLAN-{id} ha sido recibido.</p>
      <p className="confirmation-message">
        Recibirás un correo electrónico de confirmación pronto con los detalles de tu pedido.
      </p>

      <div className="confirmation-details">
        <div className="order-summary-confirm">
          <h3>Resumen del Pedido</h3>
          {items.map(item => (
            <div key={item.id} className="summary-item-confirm">
              {/* CORREGIDO: Lee desde item.variante.imagenUrl */}
              <img src={item.variante.imagenUrl} alt="Producto" /> 
              <div className="item-info">
                {/* CORREGIDO: No tenemos nombre, usamos ID de variante (o dejamos un placeholder) */}
                <span>ID Producto: {item.variante.id} (x{item.cantidad})</span> 
                {/* CORREGIDO: Usa precioUnitario y cantidad */}
                <span>S/ {(item.precioUnitario * item.cantidad).toFixed(2)}</span>
              </div>
            </div>
          ))}
          <div className="totals-confirm">
            {/* CORREGIDO: Usa subtotal y costoEnvio */}
            <div><span>Subtotal:</span> <span>S/ {subtotal.toFixed(2)}</span></div>
            <div><span>Envío:</span> <span>S/ {costoEnvio.toFixed(2)}</span></div>
            <div className="grand-total"><span>Total:</span> <span>S/ {total.toFixed(2)}</span></div>
          </div>
        </div>

        <div className="delivery-info-confirm">
          <h3>Detalles de Entrega</h3>
          {metodoEntrega === 'envio' ? (
            <>
              <p><strong>Método:</strong> Envío a Domicilio</p>
              <p><strong>Nombre:</strong> {nombreCompletoEnvio}</p>
              <p><strong>Dirección:</strong> {direccionEnvio}</p>
              <p><strong>Ciudad:</strong> {ciudadEnvio}</p>
              <p><strong>Email:</strong> {emailContacto}</p>
            </>
          ) : (
            <>
              <p><strong>Método:</strong> Recojo en Tienda</p>
              <p><strong>Tienda Seleccionada:</strong> {tiendaRecojo}</p>
              <p>Te notificaremos cuando tu pedido esté listo para recoger.</p>
            </>
          )}
        </div>
      </div>

      <Link to="/" className="back-to-home-btn">
        Volver a la Tienda
      </Link>
    </div>
  );
}

export default OrderConfirmationPage;