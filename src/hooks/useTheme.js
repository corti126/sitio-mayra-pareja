import { useState, useEffect, useRef, useCallback } from 'react';

const STORAGE_KEY = 'mayra-theme';
const DARK_SCHEME = '(prefers-color-scheme: dark)';

const readStoredPreference = () => {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch (error) {
    // localStorage puede estar bloqueado; seguimos con el tema del sistema.
  }
  return null;
};

const readSystemPreference = () => {
  try {
    return window.matchMedia(DARK_SCHEME).matches ? 'dark' : 'light';
  } catch (error) {
    return 'light';
  }
};

const applyTheme = (theme) => {
  const root = document.documentElement;
  root.setAttribute('data-theme', theme);
  root.style.colorScheme = theme;

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'dark' ? '#161113' : '#fdf8f6');
};

/**
 * Tema claro/oscuro con persistencia.
 * - Sin preferencia guardada: sigue el tema del sistema y lo mantiene en vivo.
 * - Solo se escribe en LocalStorage cuando el usuario elige explícitamente.
 */
export const useTheme = () => {
  const [storedPreference] = useState(readStoredPreference);
  const [theme, setThemeState] = useState(() => storedPreference ?? readSystemPreference());
  const userChoseRef = useRef(storedPreference !== null);

  useEffect(() => {
    applyTheme(theme);
    if (userChoseRef.current) {
      try {
        window.localStorage.setItem(STORAGE_KEY, theme);
      } catch (error) {
        // Sin persistencia disponible: el tema sigue funcionando en la sesión.
      }
    }
  }, [theme]);

  // Si el usuario nunca eligió, seguimos los cambios del sistema.
  useEffect(() => {
    if (userChoseRef.current) return undefined;
    if (!window.matchMedia) return undefined;

    const mediaQuery = window.matchMedia(DARK_SCHEME);
    const handleChange = (event) => setThemeState(event.matches ? 'dark' : 'light');

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handleChange);
      return () => mediaQuery.removeEventListener('change', handleChange);
    }
    mediaQuery.addListener(handleChange);
    return () => mediaQuery.removeListener(handleChange);
  }, []);

  const setTheme = useCallback((nextTheme) => {
    userChoseRef.current = true;
    setThemeState(nextTheme);
  }, []);

  const toggleTheme = useCallback(() => {
    userChoseRef.current = true;
    setThemeState((current) => (current === 'dark' ? 'light' : 'dark'));
  }, []);

  return { theme, setTheme, toggleTheme };
};
