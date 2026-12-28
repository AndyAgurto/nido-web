import { qs, qsa, copyToClipboard, showToast } from '../lib/dom.js';

/**
 * Mejora progresivamente el header compartido:
 * - Menú móvil colapsable accesible (ARIA + cierre con Escape o al seleccionar enlace)
 * - Switch segmentado de tema Claro / Oscuro con estado activo claro y sin ambigüedad
 * - Botones reutilizables de copia rápida (`data-copy-value`)
 */
export function initSharedHeader({ onSetTheme, onToggleTheme, getTheme }) {
  const menuBtn = qs('[data-menu-toggle]');
  const mobileNav = qs('[data-mobile-nav]');
  const themeOptions = qsa('[data-theme-option]');
  const legacyToggleBtn = qs('[data-theme-toggle]');

  const syncThemeControls = () => {
    const activeTheme = getTheme();

    themeOptions.forEach((btn) => {
      const isSelected = btn.dataset.themeOption === activeTheme;
      btn.setAttribute('aria-pressed', String(isSelected));
      btn.classList.toggle('is-active', isSelected);
    });

    if (legacyToggleBtn) {
      const isDark = activeTheme === 'dark';
      legacyToggleBtn.setAttribute('aria-pressed', String(isDark));
      const sunIcon = qs('[data-icon-sun]', legacyToggleBtn);
      const moonIcon = qs('[data-icon-moon]', legacyToggleBtn);
      if (sunIcon && moonIcon) {
        sunIcon.hidden = !isDark;
        moonIcon.hidden = isDark;
      }
    }
  };

  if (themeOptions.length > 0) {
    syncThemeControls();
    themeOptions.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextTheme = btn.dataset.themeOption;
        if (nextTheme === 'light' || nextTheme === 'dark') {
          onSetTheme(nextTheme);
          syncThemeControls();
        }
      });
    });
  } else if (legacyToggleBtn && onToggleTheme) {
    syncThemeControls();
    legacyToggleBtn.addEventListener('click', () => {
      onToggleTheme();
      syncThemeControls();
    });
  }

  // Botones de copia rápida (ej. correo en sección Contacto)
  qsa('[data-copy-value]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copyValue;
      if (!value) return;
      try {
        await copyToClipboard(value);
        showToast(`Copiado: ${value}`);
      } catch {
        showToast('No se pudo copiar automáticamente.');
      }
    });
  });

  if (menuBtn && mobileNav) {
    const closeMenu = () => {
      mobileNav.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    };

    menuBtn.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });

    qsa('a', mobileNav).forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileNav.classList.contains('is-open')) {
        closeMenu();
        menuBtn.focus();
      }
    });
  }
}
