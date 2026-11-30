import React, { useState } from 'react';
import { FaUpload } from 'react-icons/fa';
import { Modal } from '../Modal/Modal';
import './ModalAgregarFoto.css';

const IMGBB_API_KEY = 'a4ea5b36d57e09ececc110f4bb689a8d';

export const ModalAgregarFoto = ({ isOpen, onClose, onSave }) => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [fecha, setFecha] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');

  const esFormularioValido = Boolean(file) && fecha !== '';

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type.includes('image')) {
      setFile(selectedFile);
      setError('');
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(selectedFile);
    } else {
      setFile(null);
      setPreview(null);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!esFormularioValido || isUploading) return;

    setIsUploading(true);
    setError('');

    try {
      const base64File = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(String(reader.result).split(',')[1]);
        reader.onerror = () => reject(new Error('No se pudo leer el archivo'));
        reader.readAsDataURL(file);
      });

      const formData = new FormData();
      formData.append('image', base64File);

      const response = await fetch(
        `https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`,
        { method: 'POST', body: formData }
      );

      const data = await response.json();

      if (!data.success) {
        throw new Error('Imgbb rechazó la subida');
      }

      const selectedDate = new Date(`${fecha}T12:00:00`);
      const fechaOrden = selectedDate.toISOString().split('T')[0];
      const fechaDisplay = selectedDate.toLocaleDateString('es-AR').replaceAll('/', '.');

      await onSave({
        url: data.data.url,
        fecha: fechaDisplay,
        fechaOrden,
      });

      // Solo cerramos si se guardó bien.
      setFile(null);
      setPreview(null);
      setFecha('');
      setIsUploading(false);
      onClose();
    } catch (err) {
      console.error('Error al subir la imagen y guardar la foto: ', err);
      setError('No pudimos guardar la foto. Revisá tu conexión e intentá de nuevo.');
      setIsUploading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} ariaLabel="Agregar foto">
      <h3 className="modal-titulo">Agregar nueva foto</h3>
      <form onSubmit={handleSave} className="modal-form">
        <div className="input-group">
          <label htmlFor="file-input" className="input-label">
            Seleccionar imagen
          </label>
          <div className="custom-file-input-container">
            <input
              id="file-input"
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="input-file-hidden"
            />
            <label htmlFor="file-input" className="custom-file-label">
              <FaUpload aria-hidden="true" />
              <span>{file ? file.name : 'Seleccionar archivo'}</span>
            </label>
          </div>
        </div>

        {preview && <img src={preview} alt="Vista previa de la foto" className="preview-image" />}

        <div className="input-group">
          <label htmlFor="foto-fecha" className="input-label">
            Fecha
          </label>
          <input
            id="foto-fecha"
            type="date"
            value={fecha}
            onChange={(e) => setFecha(e.target.value)}
            className="input-field"
          />
        </div>

        {error && (
          <p className="modal-error" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="modal-button"
          disabled={!esFormularioValido || isUploading}
        >
          {isUploading ? 'Guardando…' : 'Guardar'}
        </button>
      </form>
    </Modal>
  );
};
