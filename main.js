// Entry point — detects which features the current page has and wires
// each feature module. All DOM feature logic lives in js/* modules.

import { initTheme } from './js/theme.js';
import { setupHeroTyper } from './js/hero-typer.js';
import { setupHeroPoses } from './js/hero-poses.js?v=5';
import { setupSpotlight } from './js/spotlight.js';
import { setupEditsCarousel } from './js/edits-carousel.js';
import { setupGalleryHeroSlides } from './js/gallery-hero-slides.js';
import { setupPets } from './js/pets.js';
import { setupProjectTags } from './js/project-tags.js';
import { setupBeforeAfter } from './js/before-after.js?v=4';
import { setupSocials } from './js/socials.js';
import { setupShortPlayer } from './js/short-player.js';
import { setupFocusModal } from './js/focus-modal.js?v=7';
import { setupScrollReveal } from './js/scroll-reveal.js?v=2';
import { renderNavLinks, setupNavScroll, setupNavLoadAnimation } from './js/nav.js?v=4';

initTheme();
renderNavLinks();
setupNavScroll();
setupNavLoadAnimation();

setupHeroTyper();
setupHeroPoses();
setupSpotlight();
setupEditsCarousel();
setupGalleryHeroSlides();

// Wait for layout, then collapse overflowing tag pills
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setupProjectTags, { once: true });
} else {
  setupProjectTags();
}
setupBeforeAfter();
setupSocials();
setupShortPlayer();
setupFocusModal();
setupScrollReveal();

document.addEventListener('DOMContentLoaded', setupPets);
