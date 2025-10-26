import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import './Cart.css';

function Cart() {
  const { cartItems, closeCart, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();

  const subtotal = cartItems.reduce((sum, item) => sum + item.precio * item.quantity, 0);

  const handleNavigate = (path) => {
    closeCart();
    navigate(path);
  };

  return (
    <div className="cart-dropdown">
      <div className="cart-header">
        <h3>Tu Carrito: {cartItems.length} Artículo(s)</h3>
      </div>
      {cartItems.length === 0 ? (
        <p className="empty-cart-message">Tu carrito está vacío.</p>
      ) : (
        <>
          <ul className="cart-items">
            {cartItems.map(item => (
              <li key={item.id} className="cart-item">
                <img src={item.imagenUrl} alt={item.nombre} className="cart-item-image" />
                <div className="cart-item-info">
                  <span className="cart-item-name">{item.nombre}</span>
                  <span className="cart-item-quantity">{item.quantity} X S/ {item.precio.toFixed(2)}</span>
                </div>
                <button className="remove-item-btn" onClick={() => removeFromCart(item.id)}>&times;</button>
              </li>
            ))}
          </ul>
          <div className="cart-subtotal">
            <span>SubTotal</span>
            <span>S/ {subtotal.toFixed(2)}</span>
          </div>
        </>
      )}
      <div className="cart-buttons">
        <button className="view-cart-btn" onClick={() => handleNavigate('/carrito')}>
          Ver Carrito
        </button>
        <button className="checkout-btn" onClick={() => handleNavigate('/checkout')}>
          Proceder al pago
        </button>
      </div>
    </div>
  );
}

export default Cart;