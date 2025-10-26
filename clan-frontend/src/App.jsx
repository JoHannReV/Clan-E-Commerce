import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from './components/ProductCard';
import './App.css';

function App() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);

  const selectedCategory = searchParams.get('categoria');

  // 1. Carga las categorías para los botones de filtro
  useEffect(() => {
    const categoriesApiUrl = 'http://localhost:8080/api/categorias';
    fetch(categoriesApiUrl)
      .then(response => response.json())
      .then(data => setCategorias(data))
      .catch(error => console.error("Error al obtener las categorías:", error));
  }, []);

  // 2. Carga los productos basado en el filtro
  useEffect(() => {
    setLoading(true);
    let productsApiUrl = 'http://localhost:8080/api/productos';

    if (selectedCategory) {
      // Si hay una categoría seleccionada, usa el nuevo endpoint
      productsApiUrl = `http://localhost:8080/api/productos/categoria/${selectedCategory}`;
    }

    fetch(productsApiUrl)
      .then(response => response.json())
      .then(data => {
        setProductos(data);
        setLoading(false);
      })
      .catch(error => {
        console.error("Error al obtener los productos:", error);
        setLoading(false);
      });
  }, [selectedCategory]); // Se ejecuta cada vez que el filtro (selectedCategory) cambia

  // 3. Función para manejar el clic en un botón de filtro
  const handleCategoryFilter = (categoryName) => {
    if (categoryName) {
      setSearchParams({ categoria: categoryName });
    } else {
      setSearchParams({}); // Limpia los parámetros para "Todos"
    }
  };

  return (
    <div className="container catalog-container">
      {/* Título dinámico */}
      <h1>{selectedCategory || 'Todo el Catálogo'}</h1>

      {/* Filtros de Categoría */}
      <div className="category-filters">
        <button 
          className={!selectedCategory ? 'active' : ''} 
          onClick={() => handleCategoryFilter(null)}
        >
          Todos
        </button>
        {categorias.map(cat => (
          <button 
            key={cat.id} 
            className={selectedCategory === cat.nombre ? 'active' : ''}
            onClick={() => handleCategoryFilter(cat.nombre)}
          >
            {cat.nombre}
          </button>
        ))}
      </div>

      {/* Cuadrícula de Productos */}
      {loading ? (
        <p>Cargando productos...</p>
      ) : (
        <div className="product-grid">
          {productos.length > 0 ? (
            productos.map(producto => (
              <ProductCard key={producto.id} product={producto} />
            ))
          ) : (
            <p>No se encontraron productos en esta categoría.</p>
          )}
        </div>
      )}
    </div>
  );
}

export default App;