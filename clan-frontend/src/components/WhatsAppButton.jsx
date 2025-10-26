import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import './WhatsAppButton.css';

function WhatsAppButton() {
  const whatsappLink = "https://wa.me/944168144"; // Tu número de WhatsApp

  return (
    <a 
      href={whatsappLink} 
      className="whatsapp-float" 
      target="_blank" 
      rel="noopener noreferrer"
    >
      <div className="whatsapp-bubble">
        ¿Te ayudamos?
      </div>
      <FaWhatsapp className="whatsapp-icon" />
    </a>
  );
}

export default WhatsAppButton;