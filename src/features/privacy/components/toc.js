import { qs, qsa } from '../../../shared/lib/dom.js';

/**
 * Índice interactivo (TOC) de la Política de Privacidad:
 * - Resalta la sección visible mediante IntersectionObserver (sin listeners pesados de scroll)
 * - Mantiene el índice abierto en escritorio y colapsable en móvil
 */
export function initPrivacyToc() {
  const detailsEl = qs('[data-privacy-toc]');
  const links = qsa('.policy-toc-link');
  const sections = qsa('.policy-section[id]');

  if (detailsEl && window.matchMedia('(min-width: 1024px)').matches) {
    detailsEl.open = true;
  }

  if (!links.length || !sections.length) return;

  const linkById = new Map(
    links.map((link) => [link.getAttribute('href')?.replace('#', ''), link]),
  );

  const setActive = (id) => {
    links.forEach((link) => link.classList.remove('is-active'));
    const current = linkById.get(id);
    if (current) current.classList.add('is-active');
  };

  setActive(sections[0].id);

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActive(visible[0].target.id);
        }
      },
      {
        rootMargin: '-96px 0px -60% 0px',
        threshold: 0.05,
      },
    );

    sections.forEach((section) => observer.observe(section));
  }

  // En móvil, colapsar TOC al elegir una sección para liberar pantalla
  links.forEach((link) => {
    link.addEventListener('click', () => {
      if (detailsEl && !window.matchMedia('(min-width: 1024px)').matches) {
        detailsEl.open = false;
      }
    });
  });
}
