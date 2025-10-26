import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import './ProductCard.css';

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);
  
  // Obtenemos la primera variante de la lista para mostrar en la tarjeta
  const firstVariant = product.variantes ? product.variantes[0] : null;

  // Si el producto no tiene variantes (ej. un error), no mostramos la tarjeta
  if (!firstVariant) {
    return null;
  }

  // Leemos los datos desde la variante
  const oldPrice = firstVariant.precio * 1.5;
  const isSale = true;

  // Creamos el objeto que se añadirá al carrito
  const cartProduct = {
    id: firstVariant.id, // ID de la VARIANTE (¡Muy importante!)
    nombre: `${product.nombre} (${firstVariant.talla})`, // Nombre combinado
    precio: firstVariant.precio,
    imagenUrl: firstVariant.imagenUrl,
  };

  return (
    <div className="card">
      <Link to={`/producto/${product.id}`} className="card-link">
        {isSale && <div className="sale-tag">SALE</div>}
        <img src={firstVariant.imagenUrl} alt={product.nombre} />
        <div className="card-info">
          <h3>{product.nombre}</h3>
          <div className="price-container">
            <span className="current-price">S/ {firstVariant.precio.toFixed(2)}</span>
            {isSale && <span className="old-price">S/ {oldPrice.toFixed(2)}</span>}
          </div>
        </div>
      </Link>
      <button className="card-button" onClick={() => addToCart(cartProduct, 1)}>
        Agregar al Carrito
      </button>
    </div>
  );
}

export default ProductCard;