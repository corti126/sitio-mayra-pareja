import React, { useState } from 'react';
import { FaCheck, FaGift } from 'react-icons/fa';
import { Modal } from '../Modal/Modal';
import { Quiz } from './Quiz';

const formatearFecha = (iso) => {
  try {
    return new Date(iso).toLocaleDateString('es-AR', {
      day: '2-digit',
      month: 'long',
    });
  } catch (error) {
    return '';
  }
};

export const ModalRegalo = ({
  regalo,
  onClose,
  vales,
  onCanjearVale,
  quiz,
  onResponderQuiz,
  onCerrarFeedbackQuiz,
}) => {
  const [confirmando, setConfirmando] = useState(false);

  if (!regalo) return null;

  const esVale = regalo.tipo === 'vale';
  const esQuiz = regalo.tipo === 'quiz' && Array.isArray(regalo.preguntas);
  const fechaIso = vales?.[regalo.dia];
  const canjeado = Boolean(fechaIso);
  const fechaCanje = canjeado ? formatearFecha(fechaIso) : '';
  const parrafos = String(regalo.contenido || '').split('\n');

  const confirmarCanje = () => {
    onCanjearVale(regalo.dia);
    setConfirmando(false);
  };

  return (
    <Modal isOpen onClose={onClose} ariaLabel={`Regalo del ${regalo.dia} de diciembre`}>
      <div className="regalo">
        <p className="regalo-dia">Día {regalo.dia} de diciembre</p>
        <h3 className="regalo-titulo">{regalo.titulo}</h3>
        {regalo.descripcion && <p className="regalo-descripcion">{regalo.descripcion}</p>}

        {regalo.imagen && (
          <img className="regalo-imagen" src={regalo.imagen} alt={regalo.titulo} />
        )}

        {Array.isArray(regalo.imagenes) && regalo.imagenes.length > 0 && (
          <div className="regalo-galeria">
            {regalo.imagenes.map((ruta, indice) => (
              <img
                key={ruta}
                className="regalo-galeria-foto"
                src={ruta}
                alt={`${regalo.titulo} — foto ${indice + 1}`}
                loading="lazy"
              />
            ))}
          </div>
        )}

        {regalo.audio && (
          <audio className="regalo-audio" controls preload="none" src={regalo.audio}>
            Tu navegador no puede reproducir este audio.
          </audio>
        )}

        {regalo.video && (
          <video className="regalo-video" controls preload="none" src={regalo.video}>
            Tu navegador no puede reproducir este video.
          </video>
        )}

        <div className="regalo-contenido">
          {parrafos.map((parrafo, indice) =>
            parrafo.trim() === '' ? (
              <span key={`espacio-${indice}`} className="regalo-espacio" aria-hidden="true" />
            ) : (
              <p key={`parrafo-${indice}`}>{parrafo}</p>
            )
          )}
        </div>

        {esQuiz && (
          <Quiz
            preguntas={regalo.preguntas}
            quiz={quiz}
            onResponder={onResponderQuiz}
            onCerrarFeedback={onCerrarFeedbackQuiz}
          />
        )}

        {regalo.enlace && (
          <a
            className="regalo-enlace"
            href={regalo.enlace}
            target="_blank"
            rel="noopener noreferrer"
          >
            {regalo.botonEnlace || 'Abrir enlace'}
          </a>
        )}

        {esVale && (
          <div className={`vale ${canjeado ? 'vale--canjeado' : ''}`}>
            <div className="vale-cabecera">
              <FaGift aria-hidden="true" />
              <div>
                <p className="vale-titulo">{regalo.vale?.titulo || regalo.titulo}</p>
                {regalo.vale?.detalle && (
                  <p className="vale-detalle">{regalo.vale.detalle}</p>
                )}
              </div>
            </div>

            {canjeado ? (
              <p className="vale-estado vale-estado--canjeado">
                <FaCheck aria-hidden="true" /> Canjeado el {fechaCanje}
              </p>
            ) : confirmando ? (
              <div className="vale-confirmacion">
                <p className="vale-confirmacion-texto">
                  ¿Confirmás que querés canjear este vale ahora?
                </p>
                <div className="vale-confirmacion-acciones">
                  <button
                    type="button"
                    className="modal-button vale-btn-cancelar"
                    onClick={() => setConfirmando(false)}
                  >
                    Cancelar
                  </button>
                  <button type="button" className="modal-button" onClick={confirmarCanje}>
                    Sí, canjear
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                className="modal-button vale-btn"
                onClick={() => setConfirmando(true)}
              >
                Canjear vale
              </button>
            )}
          </div>
        )}
      </div>
    </Modal>
  );
};
