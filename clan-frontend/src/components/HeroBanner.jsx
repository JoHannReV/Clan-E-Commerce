import React from 'react';
import { Link } from 'react-router-dom';
import './HeroBanner.css';

const bannerImageUrl = 'https://res.cloudinary.com/dx9vh67nb/image/upload/v1760641902/banner_1_mhcjp2.png';

function HeroBanner() {
  return (
    <div className="hero-container" style={{ backgroundImage: `url(${bannerImageUrl})` }}>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1>ESTILOS URBANO REDEFINIDOS</h1>
        <p>
            







            
        </p>
        <Link to="/productos" className="hero-button">
          COMPRAR AHORA
        </Link>
      </div>
    </div>
  );
}

export default HeroBanner;