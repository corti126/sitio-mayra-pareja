import React, { useEffect, useState } from 'react';

const formatear = (ms) => {
  const total = Math.max(0, Math.floor(ms / 1000));
  const dias = Math.floor(total / 86400);
  const horas = Math.floor((total % 86400) / 3600);
  const minutos = Math.floor((total % 3600) / 60);
  const segundos = total % 60;
  const p = (n) => String(n).padStart(2, '0');

  if (dias > 0) return `${dias} d ${p(horas)} h ${p(minutos)} min`;
  return `${p(horas)}:${p(minutos)}:${p(segundos)}`;
};

/**
 * Cuenta regresiva hasta el próximo regalo del Adviento.
 * Se actualiza cada segundo y usa la fecha ya calculada en Buenos Aires.
 */
export const ContadorProximoRegalo = ({ proximo }) => {
  const [ahora, setAhora] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setAhora(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  if (!proximo) {
    return (
      <div className="proximo-regalo proximo-regalo--terminado">
        <p className="proximo-regalo-etiqueta">Calendario completado</p>
        <p className="proximo-regalo-valor">Ya abriste los 30 regalos</p>
      </div>
    );
  }

  const restante = proximo.timestamp - ahora;

  // Se llegó a cero pero el hook todavía no recalculó la fecha.
  if (restante <= 0) {
    return (
      <div className="proximo-regalo">
        <p className="proximo-regalo-etiqueta">Próximo regalo · Día {proximo.dia}</p>
        <p className="proximo-regalo-valor">Ya se abrió</p>
        <p className="proximo-regalo-nota">Actualizando el calendario…</p>
      </div>
    );
  }

  const texto = formatear(restante);

  return (
    <div className="proximo-regalo">
      <p className="proximo-regalo-etiqueta">Próximo regalo · Día {proximo.dia}</p>
      <p
        className="proximo-regalo-valor"
        role="timer"
        aria-label={`Faltan ${texto} para el regalo del día ${proximo.dia}`}
      >
        {texto}
      </p>
      <p className="proximo-regalo-nota">Se abre a medianoche, y solo durante ese día</p>
    </div>
  );
};
