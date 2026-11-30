import React from 'react';
import { FaSun, FaMoon } from 'react-icons/fa';
import './TemaToggle.css';

/**
 * Selector de tema claro/oscuro.
 * El valor lo decide App.js vía useTheme; este componente solo lo muestra y avisa.
 */
export const TemaToggle = ({ theme, onToggle }) => {
  const esOscuro = theme === 'dark';
  const etiqueta = esOscuro ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro';

  return (
    <button
      type="button"
      className="tema-toggle"
      onClick={onToggle}
      aria-pressed={esOscuro}
      aria-label={etiqueta}
      title={etiqueta}
    >
      <span className="tema-toggle-icono" aria-hidden="true">
        {esOscuro ? <FaMoon /> : <FaSun />}
      </span>
      <span className="tema-toggle-texto">{esOscuro ? 'Oscuro' : 'Claro'}</span>
    </button>
  );
};
