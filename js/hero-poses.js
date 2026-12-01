// Hero pose reactions — the four pixel portraits in .hero-image respond to the
// pointer instead of the figure being tilted in 3D. Pixel art keeps its own
// grid; the character reacts by changing pose.
//
//   resting / greeting .............. pose 1 (peace sign)
//   pointer inside the hero ......... pose 1
//   pointer still for 4s ........... pose 2 (arms crossed)
//   click / tap in the hero ........ pose 4 (wink), then back
//   pointer leaves the hero ........ pose 3 (hands in pockets)
//
// Touch and other coarse pointers cannot hover, so they keep the old timed
// cycle: one pose every 4.2s. CSS owns the cross-fade (.hero-pose /
// .is-active); this module only moves the active flag.

const IDLE_MS = 4000;
const WINK_MS = 1600;
const HOLD_MS = 4200;
const RETRY_MS = 600;

const GREET = 0;
const CROSSED = 1;
const POCKETS = 2;
const WINK = 3;

export function setupHeroPoses() {
  const figure = document.querySelector('.hero-image');
  if (!figure) return;

  const poses = Array.from(figure.querySelectorAll('.hero-pose'));
  if (poses.length < 4) return;

  // Motion-only feature: the first pose stays put when motion is reduced.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const hero = document.querySelector('.hero-section') || figure;
  const hovering = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  let index = 0;

  const show = (next) => {
    if (next === index) return;
    // Never fade to a pose that has not decoded yet — that would flash empty.
    if (!poses[next].complete) {
      setTimeout(() => { if (wanted === next) show(next); }, 200);
      return;
    }
    poses[index].classList.remove('is-active');
    poses[next].classList.add('is-active');
    index = next;
  };

  let wanted = index;
  const want = (next) => {
    wanted = next;
    show(next);
  };

  if (!hovering) {
    // Coarse pointer: no hover to react to, so cycle slowly for life.
    let timer = null;
    const schedule = (delay = HOLD_MS) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        // A hidden tab keeps the timer, so skip the swap and look again shortly.
        if (document.hidden) {
          schedule(RETRY_MS);
          return;
        }
        const next = (index + 1) % poses.length;
        if (!poses[next].complete) {
          schedule(RETRY_MS);
          return;
        }
        want(next);
        schedule();
      }, delay);
    };
    schedule();
    return;
  }

  let idleTimer = null;
  let winkTimer = null;
  let inside = false;

  const settle = () => {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      if (inside && !winkTimer) want(CROSSED);
    }, IDLE_MS);
  };

  const wake = () => {
    if (winkTimer) return;
    want(GREET);
    settle();
  };

  hero.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'touch') return;
    inside = true;
    wake();
  });

  hero.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    inside = true;
    wake();
  });

  hero.addEventListener('pointerleave', () => {
    inside = false;
    clearTimeout(idleTimer);
    if (winkTimer) return;
    want(POCKETS);
  });

  hero.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch' || winkTimer) return;
    inside = true;
    clearTimeout(idleTimer);
    want(WINK);
    winkTimer = setTimeout(() => {
      winkTimer = null;
      if (inside) wake();
      else want(POCKETS);
    }, WINK_MS);
  });
}
