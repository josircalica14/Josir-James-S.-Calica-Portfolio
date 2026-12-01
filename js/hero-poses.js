// Hero pose reactions — the four pixel portraits in .hero-image respond to the
// pointer instead of the figure being tilted in 3D. Pixel art keeps its own
// grid; the character reacts by changing pose.
//
//   resting / greeting .............. pose 1 (peace sign)
//   pointer inside the hero ......... pose 1
//   pointer still for 4s ........... pose 2 (arms crossed)
//   click / tap in the hero ........ pose 4 (wink), then back, plus the pixel
//                                    burst, a short hop and a "Hey there!"
//                                    speech bubble
//   pointer leaves the hero ........ pose 3 (hands in pockets)
//
// Touch and other coarse pointers cannot hover, so they keep the old timed
// cycle: one pose every 4.2s. CSS owns the cross-fade (.hero-pose /
// .is-active); this module only moves the active flag.

const IDLE_MS = 4000;
const WINK_MS = 1600;
const HOLD_MS = 4200;
const RETRY_MS = 600;
const SAY_MS = 2000;
const HOP_MS = 520;

const GREET = 0;
const CROSSED = 1;
const POCKETS = 2;
const WINK = 3;

export function setupHeroPoses() {
  const figure = document.querySelector('.hero-image');
  if (!figure) return;

  const poses = Array.from(figure.querySelectorAll('.hero-pose'));
  if (poses.length < 4) return;

  const hero = document.querySelector('.hero-section') || figure;
  const hovering = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let index = 0;

  // ── Stage light parallax ─────────────────────────────────────────────
  // The pool behind the figure drifts a few pixels against the pointer, which
  // is enough to read the character as standing in front of a light. Batched
  // to one write per frame — it is decoration, so it may lag the cursor.
  let stageFrame = 0;
  let pointerX = 0;
  let pointerY = 0;

  const paintStage = () => {
    stageFrame = 0;
    const rect = figure.getBoundingClientRect();
    const nx = (pointerX - (rect.left + rect.width / 2)) / (rect.width * 1.8);
    const ny = (pointerY - (rect.top + rect.height / 2)) / (rect.height * 1.8);
    figure.style.setProperty('--stage-x', `${(-nx * 10).toFixed(1)}px`);
    figure.style.setProperty('--stage-y', `${(-ny * 6).toFixed(1)}px`);
  };

  const trackStage = (e) => {
    pointerX = e.clientX;
    pointerY = e.clientY;
    if (!stageFrame) stageFrame = requestAnimationFrame(paintStage);
  };

  const parkStage = () => {
    if (stageFrame) {
      cancelAnimationFrame(stageFrame);
      stageFrame = 0;
    }
    figure.style.setProperty('--stage-x', '0px');
    figure.style.setProperty('--stage-y', '0px');
  };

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

  // ── Click feedback ────────────────────────────────────────────────────
  // The greeting bubble is content, so it answers every click — touch and
  // reduced motion included. The burst and the little hop are decoration and
  // only play when motion is allowed and the pointer can hover. Both are wired
  // before the gates below, so a tap gets the bubble even on the timed cycle.
  const bubble = figure.querySelector('.hero-bubble');
  const hint = figure.querySelector('.hero-hint');
  const SPARKS = 16;
  const SHOCKS = 2;
  const SPARK_COLORS = ['#22cdda', '#8ef4fa', 'rgba(255, 255, 255, 0.92)'];
  const BURST_GAP = 380;
  let lastBurst = 0;
  let bubbleTimer = null;
  let hopTimer = null;

  const sayHello = () => {
    if (!bubble) return;
    clearTimeout(bubbleTimer);
    bubble.classList.remove('is-shown');
    // Clicking again restarts the pop instead of being swallowed by the class
    // that is already on the bubble.
    void bubble.offsetWidth;
    bubble.classList.add('is-shown');
    bubbleTimer = setTimeout(() => bubble.classList.remove('is-shown'), SAY_MS);
    // Once he has said hello, the invitation has done its job.
    if (hint) hint.classList.add('is-done');
  };

  const pixelBurst = (e) => {
    const now = performance.now();
    if (now - lastBurst < BURST_GAP) return;
    lastBurst = now;

    const rect = hero.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Two rings of squares: a tight bright one and a wider, slower, staggered
    // one, all nudged down a little so they arc like debris instead of drifting
    // out in a perfect circle. Squares only — no circles, no gradients.
    for (let i = 0; i < SPARKS; i += 1) {
      const ring = i % 2;
      const angle = (Math.PI * 2 * i) / SPARKS + Math.random() * 0.35;
      const distance = (ring ? 32 : 16) + Math.random() * (ring ? 30 : 12);
      const size = ring ? 6 : 8;
      const spark = document.createElement('span');
      spark.className = 'hero-spark';
      spark.style.left = `${x}px`;
      spark.style.top = `${y}px`;
      spark.style.width = `${size}px`;
      spark.style.height = `${size}px`;
      spark.style.margin = `${-size / 2}px 0 0 ${-size / 2}px`;
      spark.style.background = SPARK_COLORS[i % SPARK_COLORS.length];
      spark.style.setProperty('--dx', `${(Math.cos(angle) * distance).toFixed(1)}px`);
      spark.style.setProperty('--dy', `${(Math.sin(angle) * distance + 10).toFixed(1)}px`);
      spark.style.animationDelay = `${ring * 40}ms`;
      spark.style.animationDuration = `${500 + ring * 140}ms`;
      spark.addEventListener('animationend', () => spark.remove(), { once: true });
      // Fallback in case the animation never runs (tab not compositing, CSS
      // missing): the squares must not pile up in the hero.
      setTimeout(() => spark.remove(), 1200);
      hero.appendChild(spark);
    }

    for (let i = 0; i < SHOCKS; i += 1) {
      const ring = document.createElement('span');
      ring.className = i ? 'hero-shock hero-shock--late' : 'hero-shock';
      ring.style.left = `${x}px`;
      ring.style.top = `${y}px`;
      ring.addEventListener('animationend', () => ring.remove(), { once: true });
      setTimeout(() => ring.remove(), 1200);
      hero.appendChild(ring);
    }
  };

  const hop = () => {
    clearTimeout(hopTimer);
    figure.classList.remove('is-hit');
    void figure.offsetWidth;
    figure.classList.add('is-hit');
    hopTimer = setTimeout(() => figure.classList.remove('is-hit'), HOP_MS);
  };

  // Listening on the whole hero, not just the artwork: a click on the empty
  // space beside him is still a click on him, and the burst lands where the
  // cursor actually is.
  hero.addEventListener('pointerdown', (e) => {
    sayHello();
    if (reduced || e.pointerType === 'touch') return;
    pixelBurst(e);
    hop();
  });

  // Motion-only from here on: the poses, the stage light and the idle cycle
  // all stay put when motion is reduced.
  if (reduced) return;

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
    trackStage(e);
    wake();
  });

  hero.addEventListener('pointerleave', () => {
    inside = false;
    clearTimeout(idleTimer);
    parkStage();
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
