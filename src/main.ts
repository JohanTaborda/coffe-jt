import './styles/00-tokens.css';
import './styles/01-header.css';
import './styles/02-hero.css';
import './styles/03-story.css';
import './styles/04-process.css';
import './styles/05-menu.css';
import './styles/06-visit.css';
import './styles/07-illustrations.css';
import './styles/08-footer.css';

import { initAnimations } from './animations';
import { content } from './data/content';
import { initNavigation } from './nav';
import { renderFallback, renderPage } from './render';

/** Arranque: render desde los datos, navegación y animaciones (en ese orden). */
function start(): void {
  try {
    renderPage(content);
  } catch (error) {
    console.error(error);
    renderFallback(content);
    return;
  }
  initNavigation(content.ui);
  initAnimations();
}

start();
