import React from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart } from 'react-icons/fi';
import './EmptyCart.css';

function EmptyCart() {
  return (
    <div className="empty-cart-container">
      <FiShoppingCart className="empty-cart-icon" />
      <h2>Tu carrito está vacío</h2>
      <p>Parece que aún no has agregado productos. ¡Explora nuestro catálogo!</p>
      <Link to="/productos" className="empty-cart-button">
        Ir al Catálogo
      </Link>
    </div>
  );
}
export default EmptyCart;