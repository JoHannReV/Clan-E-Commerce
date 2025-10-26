import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiX } from 'react-icons/fi';
import './NewsletterModal.css';

const modalImageUrl =
  'https://res.cloudinary.com/dx9vh67nb/image/upload/v1761371923/Promo_Banner_f9z3qu.jpg';

function NewsletterModal({ onClose }) {
  const navigate = useNavigate();
  const modalRef = useRef(null);
  const ctaRef = useRef(null);

  const handleRedirect = () => {
    onClose();
    navigate('/login');
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab') {
        const focusables = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const t = setTimeout(() => ctaRef.current?.focus(), 60);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      clearTimeout(t);
    };
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose} aria-hidden="true">
      <div
        className="modal-shell" // capa para blur/glass
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="modal-content"
          role="dialog"
          aria-modal="true"
          aria-label="Regístrate en Clan"
          ref={modalRef}
        >
          <button className="close-modal-btn" onClick={onClose} aria-label="Cerrar">
            <FiX aria-hidden="true" />
          </button>

          <div className="modal-left">
            <h2 className="modal-title">REGÍSTRATE EN CLAN</h2>
            <p className="modal-copy">
              Lanzamientos exclusivos, descuentos para miembros y acceso anticipado.
            </p>

            <div className="modal-actions">
              <button ref={ctaRef} className="modal-submit-btn" onClick={handleRedirect}>
                CREAR CUENTA AHORA
              </button>
              <button className="modal-ghost-btn" onClick={onClose}>
                Continuar sin registrarme
              </button>
            </div>
          </div>

          <div
            className="modal-right"
            style={{ backgroundImage: `url(${modalImageUrl})` }}
            aria-hidden="true"
          >
            <span className="img-overlay" />
            <span className="img-sheen" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewsletterModal;
