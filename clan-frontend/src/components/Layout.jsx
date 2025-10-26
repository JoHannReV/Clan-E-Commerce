import React, { useState, useContext, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Cart from './Cart';
import Footer from './Footer';
import NewsletterModal from './NewsletterModal'; // 1. Importa el Modal
import WhatsAppButton from './WhatsAppButton'; // 2. Importa el botón de WSP
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

function Layout() {
  const { isCartOpen } = useContext(CartContext);
  const { currentUser } = useContext(AuthContext); // Trae el usuario actual
  const [showModal, setShowModal] = useState(false); // Estado para el modal

  // 3. Lógica para disparar el Modal
  useEffect(() => {
    const modalShown = sessionStorage.getItem('clanModalShown');

    // Si el usuario NO está logueado Y el modal NO se ha mostrado...
    if (!currentUser && !modalShown) {
      // Espera 1 segundo
      const timer = setTimeout(() => {
        setShowModal(true);
        sessionStorage.setItem('clanModalShown', 'true');
      }, 1000); 

      return () => clearTimeout(timer); // Limpia el timer
    }
  }, [currentUser]); // Se ejecuta cuando la info del usuario carga

  return (
    <div>
      {/* 4. Renderiza los componentes flotantes */}
      {showModal && <NewsletterModal onClose={() => setShowModal(false)} />}
      <WhatsAppButton />

      {/* 5. Renderiza el resto de la página */}
      <Navbar />
      { isCartOpen && <Cart /> } 
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

export default Layout;