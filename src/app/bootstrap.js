import { SITE_CONFIG } from './config.js';
import { initTheme, getActiveTheme, setTheme, toggleTheme } from './theme.js';
import { initSharedHeader } from '../shared/components/header.js';
import { qsa } from '../shared/lib/dom.js';
import { mountPrivacyFeature } from '../features/privacy/index.js';
import { mountShowcaseFeature } from '../features/showcase/index.js';

/**
 * Sincroniza datos globales (correo de soporte, fecha de política, paquete)
 * en cualquier nodo marcado con `data-site-*`.
 */
function hydrateSiteBindings() {
  qsa('[data-site-email]').forEach((el) => {
    el.textContent = SITE_CONFIG.supportEmail;
    if (el.tagName === 'A') {
      el.setAttribute('href', `mailto:${SITE_CONFIG.supportEmail}`);
    }
  });

  qsa('[data-site-company]').forEach((el) => {
    el.textContent = SITE_CONFIG.developerCompany;
    if (el.tagName === 'A') {
      el.setAttribute('href', SITE_CONFIG.developerWebsite);
    }
  });

  qsa('[data-site-website]').forEach((el) => {
    el.textContent = SITE_CONFIG.developerWebsite.replace(/^https?:\/\//, '');
    if (el.tagName === 'A') {
      el.setAttribute('href', SITE_CONFIG.developerWebsite);
    }
  });

  qsa('[data-site-updated]').forEach((el) => {
    el.textContent = SITE_CONFIG.policyLastUpdated;
  });

  qsa('[data-site-package]').forEach((el) => {
    el.textContent = SITE_CONFIG.packageId;
  });

  qsa('[data-site-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
}

/**
 * Composition Root de Nido Web.
 */
function bootstrap() {
  initTheme();
  hydrateSiteBindings();

  initSharedHeader({
    onSetTheme: setTheme,
    onToggleTheme: toggleTheme,
    getTheme: getActiveTheme,
  });

  const pageFeature = document.body.dataset.feature;
  if (pageFeature === 'privacy') {
    mountPrivacyFeature();
  } else if (pageFeature === 'showcase') {
    mountShowcaseFeature();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
