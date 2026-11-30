import React, { useState } from 'react';
import { Modal } from '../Modal/Modal';
import './ModalTarea.css';

export const ModalTarea = ({ isOpen, onClose, onAgregarTarea }) => {
  const [tareaTexto, setTareaTexto] = useState('');
  const [tareaFecha, setTareaFecha] = useState('');

  const esFormularioValido = tareaTexto.trim() !== '' && tareaFecha !== '';

  const handleAgregarTarea = (e) => {
    e.preventDefault();
    if (!esFormularioValido) return;

    const fechaDisplay = new Date(`${tareaFecha}T12:00:00`)
      .toLocaleDateString('es-AR')
      .replaceAll('/', '.');

    onAgregarTarea({
      texto: tareaTexto.trim(),
      fecha: fechaDisplay,
      fechaOrden: tareaFecha,
      completada: false,
    });

    setTareaTexto('');
    setTareaFecha('');
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} ariaLabel="Agregar plan">
      <h3 className="modal-titulo">Agrega planes por hacer</h3>
      <form onSubmit={handleAgregarTarea} className="modal-form">
        <div className="input-group">
          <label htmlFor="tareaTexto" className="input-label">
            Plan / Acontecimiento
          </label>
          <input
            type="text"
            id="tareaTexto"
            value={tareaTexto}
            onChange={(e) => setTareaTexto(e.target.value)}
            placeholder="Ej: Ir de picnic al parque..."
            className="input-field"
          />
        </div>
        <div className="input-group">
          <label htmlFor="tareaFecha" className="input-label">
            Fecha
          </label>
          <div className="date-input-wrapper">
            <input
              type="date"
              id="tareaFecha"
              value={tareaFecha}
              onChange={(e) => setTareaFecha(e.target.value)}
              className="input-field"
            />
          </div>
        </div>
        <button type="submit" className="modal-button" disabled={!esFormularioValido}>
          Agregar
        </button>
      </form>
    </Modal>
  );
};
