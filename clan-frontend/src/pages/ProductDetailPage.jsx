import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import ProductCard from '../components/ProductCard'; // ¡IMPORTANTE! Importamos la tarjeta
import './ProductDetailPage.css';

function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const [producto, setProducto] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [relatedProducts, setRelatedProducts] = useState([]); // ¡NUEVO ESTADO!

  // Carga los datos del producto Y los productos relacionados
  useEffect(() => {
    setLoading(true);
    setRelatedProducts([]); // Limpia los productos relacionados anteriores
    const apiUrl = `http://localhost:8080/api/productos/${id}`;

    fetch(apiUrl)
      .then(response => response.json())
      .then(data => {
        setProducto(data);
        if (data.variantes && data.variantes.length > 0) {
          setSelectedVariant(data.variantes[0]);
        }
        setLoading(false);
        
        // 2. Si el producto tiene categoría, pedimos productos relacionados
        if (data.categoria && data.categoria.nombre) {
          const relatedApiUrl = `http://localhost:8080/api/productos/categoria/${data.categoria.nombre}`;
          fetch(relatedApiUrl)
            .then(res => res.json())
            .then(relatedData => {
              // Filtramos para excluir el producto actual y tomar solo 4
              const filtered = relatedData
                .filter(p => p.id.toString() !== id)
                .slice(0, 4);
              setRelatedProducts(filtered);
            })
            .catch(err => console.error("Error al obtener relacionados:", err));
        }
      })
      .catch(error => {
        console.error("Error al obtener el producto:", error);
        setLoading(false);
      });
  }, [id]); // Se ejecuta cada vez que el ID de la URL cambia

  if (loading || !producto || !selectedVariant) {
    return <div className="container">Cargando...</div>;
  }

  const availableSizes = [...new Set(producto.variantes.map(v => v.talla))];

  const handleAddToCart = () => {
    const cartProduct = {
      id: selectedVariant.id,
      nombre: `${producto.nombre} (${selectedVariant.talla})`,
      precio: selectedVariant.precio,
      imagenUrl: selectedVariant.imagenUrl
    };
    addToCart(cartProduct, quantity);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/checkout');
  };

  return (
    <div className="container">
      <div className="product-detail-layout">

        <div className="product-image-gallery">
          <img src={selectedVariant.imagenUrl} alt={producto.nombre} />
        </div>

        <div className="product-info-details">
          <span className="product-sku">SKU: {producto.codigo}</span>
          <h1>{producto.nombre}</h1>
          <span className="product-price">S/ {selectedVariant.precio.toFixed(2)}</span>

          <div className="selector-section">
            <span className="selector-label">TALLA:</span>
            <div className="size-selector">
              {availableSizes.map(size => (
                <button 
                  key={size}
                  className={`size-option ${selectedVariant.talla === size ? 'selected' : ''}`}
                  onClick={() => setSelectedVariant(producto.variantes.find(v => v.talla === size))}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="selector-section">
            <span className="selector-label">CANTIDAD: (Stock: {selectedVariant.stock})</span>
            <div className="quantity-selector">
              <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(q => Math.min(selectedVariant.stock, q + 1))}>+</button>
            </div>
          </div>

          <div className="action-buttons">
            <button className="action-btn secondary" onClick={handleAddToCart}>
              AGREGAR AL CARRITO
            </button>
            <button className="action-btn primary" onClick={handleBuyNow}>
              COMPRAR AHORA
            </button>
          </div>

          <p className="product-description">{producto.descripcion}</p>
        </div>
      </div>

      {/* --- ¡NUEVA SECCIÓN DE PRODUCTOS RELACIONADOS! --- */}
      {relatedProducts.length > 0 && (
        <div className="related-products-section">
          <h2>TAMBIÉN TE PODRÍA INTERESAR</h2>
          <div className="related-product-grid">
            {relatedProducts.map(relatedProd => (
              <ProductCard key={relatedProd.id} product={relatedProd} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductDetailPage;