import { qs, copyToClipboard, showToast } from '../../../shared/lib/dom.js';

/**
 * Acciones rápidas de la Política de Privacidad:
 * - Copiar URL actual (útil para pegar en Google Play Console o compartir)
 * - Imprimir / Guardar en PDF
 */
export function initPrivacyActions() {
  const copyBtn = qs('[data-copy-policy-url]');
  const printBtn = qs('[data-print-policy]');

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const url = window.location.href.split('#')[0];
      try {
        await copyToClipboard(url);
        showToast('Enlace de la Política de Privacidad copiado.');
      } catch {
        showToast('No se pudo copiar automáticamente; copia la URL desde la barra del navegador.');
      }
    });
  }

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }
}
