import { qs, qsa } from '../../../shared/lib/dom.js';
import { DEMO_CATALOG } from '../data/demo-catalog.js';

/**
 * Escapa texto para evitar inyección HTML accidental al renderizar el catálogo.
 */
function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderFotosPanel() {
  const cards = DEMO_CATALOG.fotos
    .map((item) => {
      const mediaHtml = item.src
        ? `
          <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt)}" loading="lazy" decoding="async" />
          <button
            type="button"
            class="media-frame-trigger"
            data-lightbox-src="${escapeHtml(item.src)}"
            data-lightbox-title="${escapeHtml(item.title)}"
            aria-label="Ampliar captura: ${escapeHtml(item.title)}"
          ></button>
        `
        : `
          <span class="badge badge--primary">Próximamente</span>
          <strong style="font-size: 0.9rem;">Espacio reservado para captura</strong>
        `;

      return `
        <article class="media-card">
          <div class="media-frame">${mediaHtml}</div>
          <div class="media-card-body">
            <div class="media-card-meta">
              <span class="badge badge--neutral">${escapeHtml(item.module)}</span>
              ${item.src ? '<span class="badge badge--success">Disponible</span>' : '<span class="badge badge--accent">En preparación</span>'}
            </div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.description)}</p>
          </div>
        </article>
      `;
    })
    .join('');

  return `<div class="demo-grid">${cards}</div>`;
}

function renderVideosPanel() {
  const cards = DEMO_CATALOG.videos
    .map((item) => {
      let mediaHtml = `
        <span class="badge badge--primary">Próximamente</span>
        <strong style="font-size: 0.9rem;">Video demo en producción (${escapeHtml(item.duration)})</strong>
      `;

      if (item.videoSrc) {
        const posterAttr = item.poster ? ` poster="${escapeHtml(item.poster)}"` : '';
        mediaHtml = `
          <video controls preload="none"${posterAttr}>
            <source src="${escapeHtml(item.videoSrc)}" />
            Tu navegador no soporta reproducción de video HTML5.
          </video>
        `;
      } else if (item.youtubeId) {
        mediaHtml = `
          <iframe
            src="https://www.youtube-nocookie.com/embed/${escapeHtml(item.youtubeId)}"
            title="${escapeHtml(item.title)}"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        `;
      }

      const disponible = Boolean(item.videoSrc || item.youtubeId);

      return `
        <article class="media-card">
          <div class="media-frame">${mediaHtml}</div>
          <div class="media-card-body">
            <div class="media-card-meta">
              <span class="badge badge--neutral">${escapeHtml(item.duration)}</span>
              ${disponible ? '<span class="badge badge--success">Disponible</span>' : '<span class="badge badge--accent">Próximamente</span>'}
            </div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.description)}</p>
          </div>
        </article>
      `;
    })
    .join('');

  return `<div class="demo-grid">${cards}</div>`;
}

function renderTutorialesPanel() {
  const items = DEMO_CATALOG.tutoriales
    .map((item, idx) => {
      const stepsHtml = item.steps
        .map((step) => `<li>${escapeHtml(step)}</li>`)
        .join('');

      return `
        <details class="tutorial-item" ${idx === 0 ? 'open' : ''}>
          <summary class="tutorial-summary">
            <div>
              <div style="display:flex; gap: 0.5rem; flex-wrap:wrap; margin-bottom: 0.35rem;">
                <span class="badge badge--primary">${escapeHtml(item.level)}</span>
                <span class="badge badge--neutral">${escapeHtml(item.duration)}</span>
              </div>
              <h3 style="font-size: var(--text-lg);">${escapeHtml(item.title)}</h3>
              <p style="font-size: var(--text-sm); color: var(--color-text-muted); margin-top: 0.2rem;">
                ${escapeHtml(item.summary)}
              </p>
            </div>
            <span class="badge badge--neutral" aria-hidden="true">Ver pasos ▾</span>
          </summary>
          <ol class="tutorial-steps">${stepsHtml}</ol>
        </details>
      `;
    })
    .join('');

  return `<div class="tutorials-list">${items}</div>`;
}

/**
 * Monta las pestañas interactivas del Hub Demo (Fotos, Videos, Tutoriales)
 * y el visor lightbox para cuando se agreguen capturas reales.
 */
export function initDemoHub() {
  const root = qs('[data-demo-hub]');
  if (!root) return;

  const tabs = qsa('[role="tab"]', root);
  const panel = qs('[data-demo-panel]', root);
  const dialog = qs('#nido-lightbox');
  const dialogImg = dialog ? qs('img', dialog) : null;
  const dialogTitle = dialog ? qs('[data-lightbox-heading]', dialog) : null;
  const dialogClose = dialog ? qs('[data-lightbox-close]', dialog) : null;

  const renderByKey = (key) => {
    if (!panel) return;
    if (key === 'videos') {
      panel.innerHTML = renderVideosPanel();
    } else if (key === 'tutoriales') {
      panel.innerHTML = renderTutorialesPanel();
    } else {
      panel.innerHTML = renderFotosPanel();
    }
  };

  const activateTab = (targetTab, shouldFocus = false) => {
    const key = targetTab.dataset.tabKey;
    tabs.forEach((tab) => {
      const selected = tab === targetTab;
      tab.setAttribute('aria-selected', String(selected));
      tab.setAttribute('tabindex', selected ? '0' : '-1');
    });
    renderByKey(key);
    if (shouldFocus) targetTab.focus();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab));
    tab.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        activateTab(tabs[(index + 1) % tabs.length], true);
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        activateTab(tabs[(index - 1 + tabs.length) % tabs.length], true);
      }
    });
  });

  // Delegación de clics para lightbox de capturas
  if (panel && dialog && dialogImg && dialogTitle) {
    panel.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-lightbox-src]');
      if (!trigger) return;
      dialogImg.src = trigger.dataset.lightboxSrc;
      dialogImg.alt = trigger.dataset.lightboxTitle || 'Captura de Nido';
      dialogTitle.textContent = trigger.dataset.lightboxTitle || 'Captura de Nido';
      dialog.showModal();
    });

    if (dialogClose) {
      dialogClose.addEventListener('click', () => dialog.close());
    }

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
  }

  // Render inicial
  if (tabs.length > 0) {
    activateTab(tabs[0]);
  }
}
