import React, { useCallback, useEffect, useRef, useState } from "react";
import "./Ruleta.css";

const premios = [
  "Cine",
  "Noche de pelis",
  "Casa chill",
  "Salir a pasear",
  "Casino",
  "Cocinamos",
  "Sexo",
  "Amigos",
];

const COLORES = [
  "#e8b4bc",
  "#f0cfd3",
  "#e7c6ae",
  "#e0cfc3",
  "#d9c7d3",
  "#e5b8c4",
  "#e9d3c8",
  "#dcc3cb",
];

const TEXTO_SECTOR = "#4a3238";
const ARC = (2 * Math.PI) / premios.length;
const ARC_DEG = 360 / premios.length;

export const Ruleta = () => {
  const canvasRef = useRef(null);
  const [girando, setGirando] = useState(false);
  const [premio, setPremio] = useState("");
  const [rotation, setRotation] = useState(0);

  const dibujarRuleta = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const size = canvas.width;
    const centro = size / 2;
    const radioExterior = size / 2 - 8;
    const radioInterior = 36;

    ctx.clearRect(0, 0, size, size);

    for (let i = 0; i < premios.length; i += 1) {
      const inicio = i * ARC;

      ctx.beginPath();
      ctx.moveTo(centro, centro);
      ctx.arc(centro, centro, radioExterior, inicio, inicio + ARC);
      ctx.closePath();
      ctx.fillStyle = COLORES[i % COLORES.length];
      ctx.fill();

      // Etiqueta del sector (se invierte en la mitad izquierda para que no quede
      // cabeza abajo).
      const medio = inicio + ARC / 2;
      ctx.save();
      ctx.translate(centro, centro);
      ctx.rotate(medio);
      ctx.textBaseline = "middle";
      ctx.fillStyle = TEXTO_SECTOR;
      ctx.font = '600 13px "Josefin Sans", sans-serif';
      if (Math.cos(medio) >= 0) {
        ctx.textAlign = "right";
        ctx.fillText(premios[i], radioExterior - 12, 0);
      } else {
        ctx.rotate(Math.PI);
        ctx.textAlign = "left";
        ctx.fillText(premios[i], -(radioExterior - 12), 0);
      }
      ctx.restore();
    }

    // Centro de la ruleta.
    ctx.beginPath();
    ctx.arc(centro, centro, radioInterior, 0, 2 * Math.PI);
    ctx.fillStyle = "#fdf8f6";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "#e0c6cd";
    ctx.stroke();
  }, []);

  useEffect(() => {
    dibujarRuleta();
  }, [dibujarRuleta]);

  const girar = () => {
    if (girando) return;
    setPremio("");
    setGirando(true);

    const vueltas = 5 + Math.floor(Math.random() * 3);
    const extra = Math.random() * 360;
    setRotation((actual) => actual + vueltas * 360 + extra);
  };

  const handleTransitionEnd = () => {
    if (!girando) return;

    const normalizado = ((rotation % 360) + 360) % 360;
    // El puntero está arriba (270° en coordenadas del canvas).
    const punteroLocal = ((270 - normalizado) % 360 + 360) % 360;
    const indice = Math.floor(punteroLocal / ARC_DEG) % premios.length;

    setPremio(premios[indice]);
    setGirando(false);
  };

  return (
    <div className="ruleta-container">
      <h2 className="titulo-ruleta">¿Qué hacemos?</h2>
      <div className="ruleta-wrapper">
        <div className="ruleta-puntero" aria-hidden="true"></div>
        <canvas
          ref={canvasRef}
          className="ruleta-canvas"
          width="300"
          height="300"
          style={{ transform: `rotate(${rotation}deg)` }}
          onTransitionEnd={handleTransitionEnd}
          aria-hidden="true"
        ></canvas>
      </div>
      <button className="boton-girar" onClick={girar} disabled={girando}>
        {girando ? "Girando…" : "Girar ruleta"}
      </button>
      <p className="premio-texto" aria-live="polite">
        {premio ? (
          <>
            ¡Hoy toca: <strong>{premio}</strong>!
          </>
        ) : (
          "\u00a0"
        )}
      </p>
    </div>
  );
};
