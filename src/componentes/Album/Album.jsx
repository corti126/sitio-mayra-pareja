import React, { useState } from 'react';
import { FaPlus, FaTrash, FaDownload } from 'react-icons/fa';
import { Modal } from '../Modal/Modal';
import { ModalAgregarFoto } from '../ModalAgregarFoto/ModalAgregarFoto';
import './Album.css';

export const Album = ({ fotos, agregarFoto, eliminarFoto, cargando }) => {
  const [isModalOpenAgregar, setIsModalOpenAgregar] = useState(false);
  const [fotoAmpliada, setFotoAmpliada] = useState(null);
  const [fotoAEliminar, setFotoAEliminar] = useState(null);

  const openModalAgregar = () => setIsModalOpenAgregar(true);
  const closeModalAgregar = () => setIsModalOpenAgregar(false);

  const handleGuardarFoto = (nuevaFoto) => agregarFoto(nuevaFoto);

  const confirmarEliminar = async () => {
    if (!fotoAEliminar) return;
    await eliminarFoto(fotoAEliminar.id);
    setFotoAEliminar(null);
  };

  const handleDownloadImage = async (url) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = `recuerdo-${Date.now()}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // Liberamos el objeto después de que el navegador haya iniciado la descarga.
      setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    } catch (error) {
      console.error('Error al descargar la imagen:', error);
    }
  };

  return (
    <div className="album-wrapper">
      <h2 className="album-titulo">Álbum de Recuerdos</h2>
      <button className="album-add-button" onClick={openModalAgregar}>
        <FaPlus aria-hidden="true" /> Agregar foto
      </button>

      <div className="album-container">
        {cargando && <p className="album-empty">Cargando recuerdos…</p>}

        {!cargando && fotos.length === 0 && (
          <p className="album-empty">Agrega tu primer recuerdo</p>
        )}

        {!cargando &&
          fotos.map((foto) => (
            <figure className="album-photo" key={foto.id}>
              <button
                type="button"
                className="photo-image-container"
                onClick={() => setFotoAmpliada(foto)}
                aria-label={`Ampliar foto del ${foto.fecha}`}
              >
                <img src={foto.url} alt={`Recuerdo del ${foto.fecha}`} loading="lazy" />
              </button>

              <figcaption className="photo-date">{foto.fecha}</figcaption>

              <button
                type="button"
                className="delete-photo"
                onClick={() => setFotoAEliminar(foto)}
                aria-label={`Eliminar foto del ${foto.fecha}`}
                title="Eliminar"
              >
                <FaTrash size={14} aria-hidden="true" />
              </button>
            </figure>
          ))}
      </div>

      <ModalAgregarFoto
        isOpen={isModalOpenAgregar}
        onClose={closeModalAgregar}
        onSave={handleGuardarFoto}
      />

      {fotoAmpliada && (
        <Modal
          isOpen={Boolean(fotoAmpliada)}
          onClose={() => setFotoAmpliada(null)}
          ariaLabel="Foto ampliada"
        >
          <div className="album-viewer">
            <img
              className="album-viewer-img"
              src={fotoAmpliada.url}
              alt={`Recuerdo del ${fotoAmpliada.fecha}`}
            />
            <div className="album-viewer-actions">
              <span className="album-viewer-fecha">{fotoAmpliada.fecha}</span>
              <button
                type="button"
                className="album-viewer-download"
                onClick={() => handleDownloadImage(fotoAmpliada.url)}
              >
                <FaDownload aria-hidden="true" /> Descargar
              </button>
            </div>
          </div>
        </Modal>
      )}

      <Modal
        isOpen={Boolean(fotoAEliminar)}
        onClose={() => setFotoAEliminar(null)}
        ariaLabel="Confirmar eliminación"
      >
        <h3 className="modal-titulo">¿Eliminar este recuerdo?</h3>
        <p className="album-confirm-texto">
          Se va a quitar la foto del {fotoAEliminar?.fecha} del álbum. Esta acción no se
          puede deshacer.
        </p>
        <div className="album-confirm-actions">
          <button
            type="button"
            className="modal-button album-confirm-cancel"
            onClick={() => setFotoAEliminar(null)}
          >
            Cancelar
          </button>
          <button type="button" className="modal-button" onClick={confirmarEliminar}>
            Eliminar
          </button>
        </div>
      </Modal>
    </div>
  );
};
