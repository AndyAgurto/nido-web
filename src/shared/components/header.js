import { qs, qsa } from '../lib/dom.js';

/**
 * Mejora progresivamente el header compartido:
 * - Menú móvil colapsable accesible (ARIA + cierre con Escape o al seleccionar enlace)
 * - Botón de alternancia de tema claro/oscuro
 */
export function initSharedHeader({ onToggleTheme, getTheme }) {
  const menuBtn = qs('[data-menu-toggle]');
  const mobileNav = qs('[data-mobile-nav]');
  const themeBtn = qs('[data-theme-toggle]');

  const syncThemeButton = () => {
    if (!themeBtn) return;
    const isDark = getTheme() === 'dark';
    themeBtn.setAttribute('aria-pressed', String(isDark));
    themeBtn.setAttribute(
      'aria-label',
      isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro',
    );
    themeBtn.setAttribute(
      'title',
      isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro',
    );
    const sunIcon = qs('[data-icon-sun]', themeBtn);
    const moonIcon = qs('[data-icon-moon]', themeBtn);
    if (sunIcon && moonIcon) {
      sunIcon.hidden = !isDark;
      moonIcon.hidden = isDark;
    }
  };

  if (themeBtn) {
    syncThemeButton();
    themeBtn.addEventListener('click', () => {
      onToggleTheme();
      syncThemeButton();
    });
  }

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
