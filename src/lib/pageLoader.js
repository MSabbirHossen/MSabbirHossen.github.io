/**
 * Drives the logo loader that is written into index.html. It covers the first visit from the
 * first paint, and later any page whose code takes a while to arrive.
 *
 * Browsers do not report how much code is left, so the S creeps towards 90% in CSS and only
 * runs to 100% here, once the page is ready.
 */
const SHOW_AFTER = 200;
const FILL_TIME = 200;
const FADE_TIME = 150;

const loader = document.getElementById('page-loader');
const fill = loader?.querySelector('.loader-fill');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let filling = null;
let revealing = null;

const isVisible = () => Boolean(loader) && !loader.hidden;
const creep = () => fill.getAnimations().find((animation) => animation.animationName);

function hide() {
  loader.hidden = true;
  loader.classList.add('is-between-pages');
  loader.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
  filling = null;
}

// Timers, not animation events: those stall in a background tab and would hold the page back.
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function animate(element, keyframes, duration) {
  const time = reducedMotion.matches ? 0 : duration;
  element.animate(keyframes, { duration: time, easing: 'ease-out', fill: 'forwards' });
  return wait(time);
}

/** Runs the S from wherever it is to 100%. */
function complete() {
  filling ??= animate(
    fill,
    [{ clipPath: window.getComputedStyle(fill).clipPath }, { clipPath: 'inset(0 0% 0 0)' }],
    FILL_TIME
  );
  return filling;
}

/** Moves the first visit along faster: the main code has arrived. */
export function speedUpLoader() {
  if (isVisible()) creep()?.updatePlaybackRate(3);
}

export function setLoaderLabel(text) {
  const label = loader?.querySelector('.loader-label');
  if (label) label.textContent = text;
}

/** Finishes the S, then fades the loader away. Safe to call when it is not showing. */
export function revealPage() {
  if (!isVisible()) return;

  // Ready before the logo was drawn: skip it rather than flash it.
  const isFirstVisit = !loader.classList.contains('is-between-pages');
  if (isFirstVisit && !filling && (creep()?.currentTime ?? 0) < SHOW_AFTER) {
    hide();
    return;
  }

  revealing ??= complete()
    .then(() => animate(loader, [{ opacity: 1 }, { opacity: 0 }], FADE_TIME))
    .then(() => {
      hide();
      revealing = null;
    });
}

/** Wraps a page import: shows the loader if it is slow, and holds the page until the S is full. */
export async function loadPage(importPage) {
  const timer = setTimeout(() => {
    if (loader) loader.hidden = false;
  }, SHOW_AFTER);

  try {
    const page = await importPage();
    clearTimeout(timer);
    if (isVisible() && !revealing) await complete();
    return page;
  } finally {
    clearTimeout(timer);
    // The new page normally reveals itself. This covers a failed load, or going back meanwhile.
    setTimeout(revealPage, 1000);
  }
}
