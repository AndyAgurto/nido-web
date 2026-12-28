import { initPrivacyToc } from './components/toc.js';
import { initPrivacyActions } from './components/actions.js';

/**
 * Public API del feature Privacy.
 */
export function mountPrivacyFeature() {
  initPrivacyToc();
  initPrivacyActions();
}
