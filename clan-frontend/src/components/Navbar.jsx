import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext'; // Only one import needed
import ProfileDropdown from './ProfileDropdown'; 
import './Navbar.css';
import { FiUser, FiShoppingCart } from 'react-icons/fi';

function Navbar() {
  const { cartItems, toggleCart } = useContext(CartContext);
  const { currentUser } = useContext(AuthContext); // Get the current user state
  const [showProfile, setShowProfile] = useState(false);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">CLAN</Link>
      
      <div className="navbar-icons">
        {/* Conditional rendering based on currentUser */}
        {currentUser ? (
          <div 
            className="profile-container"
            onMouseEnter={() => setShowProfile(true)}
            onMouseLeave={() => setShowProfile(false)}
          >
            <FiUser className="navbar-icon" />
            {showProfile && <ProfileDropdown />} 
          </div>
        ) : (
          <Link to="/login" className="navbar-icon-link">
            <FiUser className="navbar-icon" />
          </Link>
        )}
        
        <div className="navbar-cart" onClick={toggleCart}>
          <FiShoppingCart className="cart-icon" />
          {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
        </div>
      </div>
    </nav>
  );
}
export default Navbar;