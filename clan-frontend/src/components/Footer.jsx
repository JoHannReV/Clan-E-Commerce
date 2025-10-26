import React from 'react';
import './Footer.css';
import { FaFacebookF, FaInstagram, FaYoutube, FaTiktok, FaPinterest } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-grid container">
        <div className="footer-column">
          <h3>Atención al cliente</h3>
          <ul>
            <li><a href="#">Formas de pago</a></li>
            <li><a href="#">Métodos de Envío</a></li>
            <li><a href="#">Cambios & Devoluciones</a></li>
            <li><a href="#">Guía de Tallas</a></li>
            <li><a href="#">Preguntas frecuentes (FAQ)</a></li>
            <li><a href="#">Contáctanos</a></li>
          </ul>
        </div>
        <div className="footer-column">
          <h3>Nosotros</h3>
          <ul>
            <li><a href="#">Quienes somos</a></li>
            <li><a href="#">Reviews de clientes</a></li>
            <li><a href="#">Nuestras Tiendas</a></li>
            <li><a href="#">Ventas Mayoristas</a></li>
            <li><a href="#">Trabaja con nosotros</a></li>
          </ul>
        </div>
        <div className="footer-column">
          <h3>Síguenos</h3>
          <div className="footer-social">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaYoutube /></a>
            <a href="#"><FaTiktok /></a>
            <a href="#"><FaPinterest /></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2025 CLAN. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;