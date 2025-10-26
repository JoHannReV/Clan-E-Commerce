import React, { useState } from 'react';
import './AddPaymentModal.css';

function AddPaymentModal({ onClose, onSave }) {
  const [formData, setFormData] = useState({
    tipoTarjeta: 'Visa',
    ultimosCuatro: '',
    fechaExpiracion: '',
    nombreTitular: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSave(formData);
    } catch (error) {
      console.error("Error en onSave:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>Añadir Nuevo Método de Pago</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Nombre del Titular</label>
            <input type="text" name="nombreTitular" onChange={handleChange} required />
          </div>
          <div className="input-group">
            <label>Número de Tarjeta (simulado)</label>
            <input type="text" name="ultimosCuatro" placeholder="Solo los últimos 4 dígitos" maxLength="4" onChange={handleChange} required />
          </div>
          <div className="form-grid">
            <div className="input-group">
              <label>Fecha Expiración (MM/AA)</label>
              <input type="text" name="fechaExpiracion" placeholder="MM/AA" maxLength="5" onChange={handleChange} required />
            </div>
            <div className="input-group">
              <label>Tipo</label>
              <select name="tipoTarjeta" value={formData.tipoTarjeta} onChange={handleChange}>
                <option value="Visa">Visa</option>
                <option value="MasterCard">MasterCard</option>
              </select>
            </div>
          </div>
          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose} disabled={loading}>
              Cancelar
            </button>
            <button type="submit" className="btn-save" disabled={loading}>
              {loading ? 'Guardando...' : 'Guardar Tarjeta'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
export default AddPaymentModal;