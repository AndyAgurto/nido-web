/**
 * Utilidades DOM puras reutilizables en toda la aplicación (sin lógica de negocio).
 */

export const qs = (selector, root = document) => root.querySelector(selector);
export const qsa = (selector, root = document) => Array.from(root.querySelectorAll(selector));

let toastTimerId = null;

/**
 * Muestra un mensaje flotante accesible (`aria-live="polite"`).
 */
export function showToast(message, durationMs = 2800) {
  let toast = qs('#nido-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'nido-toast';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  requestAnimationFrame(() => toast.classList.add('is-visible'));

  if (toastTimerId) window.clearTimeout(toastTimerId);
  toastTimerId = window.setTimeout(() => {
    toast.classList.remove('is-visible');
  }, durationMs);
}

/**
 * Copia texto al portapapeles con fallback seguro.
 */
export async function copyToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return true;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  const ok = document.execCommand('copy');
  document.body.removeChild(textarea);
  return ok;
}
