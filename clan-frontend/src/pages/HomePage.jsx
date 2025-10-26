import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import CategoryCard from '../components/CategoryCard';
import HeroBanner from '../components/HeroBanner';
import ProductCard from '../components/ProductCard';
// Ya no importamos AuthContext ni NewsletterModal aquí
import './HomePage.css';

const categories = [
  {
    title: 'Conjuntos',
    imageUrl: 'https://res.cloudinary.com/dx9vh67nb/image/upload/v1760640073/Conjuntos_Banner_jhrtab.png',
    linkTo: '/productos'
  },
  {
    title: 'Casacas',
    imageUrl: 'https://res.cloudinary.com/dx9vh67nb/image/upload/v1760641136/Casacas_Banner_ywzkvu.jpg',
    linkTo: '/productos'
  },
  {
    title: 'Sudaderas',
    imageUrl: 'https://res.cloudinary.com/dx9vh67nb/image/upload/v1760641035/Sudaderas_Banner_n2a971.jpg',
    linkTo: '/productos'
  },
  {
    title: 'Polos',
    imageUrl: 'https://res.cloudinary.com/dx9vh67nb/image/upload/v1760640818/Polos_Banner_w415nn.jpg',
    linkTo: '/productos'
  },
  {
    title: 'Shorts',
    imageUrl: 'https://res.cloudinary.com/dx9vh67nb/image/upload/v1760641071/Shorts_Banner_ftkgwx.jpg',
    linkTo: '/productos'
  },
  {
    title: 'Gorras',
    imageUrl: 'https://res.cloudinary.com/dx9vh67nb/image/upload/v1761371114/Gorras_Banner_mjkyqt.jpg',
    linkTo: '/productos'
  },
  {
    title: 'Mochilas',
    imageUrl: 'https://res.cloudinary.com/dx9vh67nb/image/upload/v1761371236/Mochila_Banner_fu3r4z.jpg',
    linkTo: '/productos'
  },
  {
    title: 'Buzos',
    imageUrl: 'https://res.cloudinary.com/dx9vh67nb/image/upload/v1761371373/Buzos_Banner_xpgfu3.jpg',
    linkTo: '/productos'
  },
  {
    title: 'Accesorios',
    imageUrl: 'https://res.cloudinary.com/dx9vh67nb/image/upload/v1760641162/Accesorios_Banner_knqlyp.jpg',
    linkTo: '/productos'
  },
];

function HomePage() {
  const [bestSellers, setBestSellers] = useState([]);

  useEffect(() => {
    const apiUrl = 'http://localhost:8080/api/productos';
    fetch(apiUrl)
      .then(response => response.json())
      .then(data => {
        setBestSellers(data.slice(0, 4)); 
      })
      .catch(error => console.error("Error al obtener productos:", error));
  }, []);

  // ¡Se eliminó la lógica del modal de aquí!

  return (
    <div>
      {/* El modal ya no se renderiza aquí */}

      <HeroBanner />

      <div className="container">
        <div className="category-showcase">
          {categories.map(category => (
            <CategoryCard 
              key={category.title}
              title={category.title}
              imageUrl={category.imageUrl}
              linkTo={category.linkTo}
            />
          ))}
        </div>

        <div className="bestsellers-section">
          <div className="bestsellers-header">
            <h2>OFERTAS DEL DIA</h2>
            <Link to="/productos" className="view-all-link">Ver todo</Link>
          </div>
          <div className="product-grid">
            {bestSellers.map(producto => (
              <ProductCard key={producto.id} product={producto} />
            ))}
          </div>
        </div>

        {/* Eliminamos RegisterCTA como pediste */}
      </div>
    </div>
  );
}

export default HomePage;