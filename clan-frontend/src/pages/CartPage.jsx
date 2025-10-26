import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom'; // Importamos useNavigate
import { CartContext } from '../context/CartContext';
import EmptyCart from '../components/EmptyCart';
import './CartPage.css';

function CartPage() {
  const { cartItems, addToCart, decreaseQuantity, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate(); // Inicializamos el hook

  const subtotal = cartItems.reduce((sum, item) => sum + item.precio * item.quantity, 0);

  if (cartItems.length === 0) {
    return (
      <div className="container">
        <h1>Resumen de Compra</h1>
        <EmptyCart />
      </div>
    );
  }

  return (
    <div className="container">
      <h1>Resumen de Compra</h1>
      <div className="cart-page-container">
        <table className="cart-table">
          <thead>
            <tr>
              <th>Producto</th>
              <th>Precio</th>
              <th>Cantidad</th>
              <th>Total</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {cartItems.map(item => (
              <tr key={item.id}>
                <td className="product-cell">
                  <img src={item.imagenUrl} alt={item.nombre} />
                  {item.nombre}
                </td>
                <td>S/ {item.precio.toFixed(2)}</td>
                <td className="quantity-cell">
                  <button onClick={() => decreaseQuantity(item.id)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => addToCart(item)}>+</button>
                </td>
                <td>S/ {(item.precio * item.quantity).toFixed(2)}</td>
                <td>
                  <button className="remove-btn" onClick={() => removeFromCart(item.id)}>X</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="cart-summary">
          <h2>Total del Carrito</h2>
          <p>Subtotal: <span>S/ {subtotal.toFixed(2)}</span></p>
          {/* ¡AQUÍ ESTÁ LA LÍNEA CORREGIDA! */}
          <button className="checkout-btn" onClick={() => navigate('/checkout')}>
            PROCEDER AL PAGO
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartPage;