const THEME_STORAGE_KEY = 'nido_web_theme';

/**
 * Obtiene el tema efectivo actual ('light' | 'dark').
 */
export function getActiveTheme() {
  const explicit = document.documentElement.getAttribute('data-theme');
  if (explicit === 'dark' || explicit === 'light') return explicit;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/**
 * Aplica y guarda el tema elegido por el usuario.
 */
export function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Almacenamiento bloqueado por privacidad del navegador: degradar sin error
  }
}

/**
 * Inicializa el tema respetando preferencia guardada o del sistema.
 */
export function initTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      document.documentElement.setAttribute('data-theme', saved);
    }
  } catch {
    // Ignorar
  }
}

/**
 * Alterna entre tema claro y oscuro.
 */
export function toggleTheme() {
  const next = getActiveTheme() === 'dark' ? 'light' : 'dark';
  setTheme(next);
  return next;
}
