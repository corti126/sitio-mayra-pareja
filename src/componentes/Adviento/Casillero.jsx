import React from 'react';
import { FaLock, FaGift, FaCheck } from 'react-icons/fa';

/**
 * Un casillero del calendario. El tamaño (pequeno/mediano/grande/especial) es
 * independiente del estado, así el mosaico no se deforma.
 *
 * estado: 'hoy' | 'futuro' | 'pasado' | 'fuera'
 *   hoy     → es su día, es el único momento en que se puede abrir
 *   futuro  → todavía no llegó
 *   pasado  → ya pasó su día: se cierra para siempre
 *
 * El título NO se muestra mientras esté cerrado: el regalo tiene que ser
 * sorpresa.
 */
export const Casillero = ({ regalo, estado, disponible, abierto, onAbrir }) => {
  const tamano = regalo.tamano || 'pequeno';
  const paleta = ((regalo.dia - 1) % 6) + 1;

  const clases = [
    'casillero',
    `casillero--${tamano}`,
    `casillero--paleta-${paleta}`,
  ];

  if (estado === 'hoy') clases.push('casillero--hoy');
  if (estado === 'pasado') clases.push('casillero--pasado');
  if (!disponible) clases.push('casillero--cerrado');
  if (abierto) clases.push('casillero--abierto');
  if (regalo.destacado) clases.push('casillero--destacado');
  if (regalo.tipo === 'vale') clases.push('casillero--vale');

  const etiqueta = disponible
    ? `Abrir regalo del ${regalo.dia} de diciembre: ${regalo.titulo}`
    : estado === 'pasado'
      ? `Regalo del ${regalo.dia} de diciembre, el día ya pasó`
      : `Regalo del ${regalo.dia} de diciembre, todavía bloqueado`;

  const insignia = abierto ? 'Abierto' : estado === 'hoy' ? 'Hoy' : null;

  return (
    <button
      type="button"
      className={clases.join(' ')}
      onClick={() => disponible && onAbrir(regalo)}
      disabled={!disponible}
      aria-label={etiqueta}
    >
      {/* Número grande de fondo: es papel de regalo, no lectura. */}
      <span className="casillero-marca" data-dia={regalo.dia} aria-hidden="true" />
      {/* Lazo del regalo. */}
      <span className="casillero-lazo" aria-hidden="true" />

      <span className="casillero-numero">{regalo.dia}</span>

      <span className="casillero-cuerpo" aria-hidden="true">
        {disponible ? (
          <>
            <span className="casillero-icono">
              {abierto ? <FaCheck /> : <FaGift />}
            </span>
            <span className="casillero-titulo">{regalo.titulo}</span>
          </>
        ) : (
          <span className="casillero-icono">
            <FaLock />
          </span>
        )}
      </span>

      {insignia && <span className="casillero-badge">{insignia}</span>}
    </button>
  );
};
