import React from 'react';
import { Link } from 'react-router-dom';
import './CategoryCard.css';

function CategoryCard({ title, imageUrl, linkTo }) {
  const cardStyle = {
    backgroundImage: `url(${imageUrl})`
  };

  return (
    <Link to={linkTo} className="category-card" style={cardStyle}>
      <div className="category-card-overlay"></div>
      <div className="category-card-content">
        <h2>{title}</h2>
        <button>COMPRAR AHORA</button>
      </div>
    </Link>
  );
}

export default CategoryCard;