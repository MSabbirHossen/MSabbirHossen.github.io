/**
 * Keyboard support for an ARIA tablist (WAI-ARIA Tabs pattern, automatic
 * activation). Attach to the tablist's onKeyDown. Arrow keys follow reading
 * direction, so Left/Right swap in RTL.
 */
export function handleTabListKeyDown(event, { activeIndex, count, onSelect, isRTL = false }) {
  const forward = isRTL ? 'ArrowLeft' : 'ArrowRight';
  const backward = isRTL ? 'ArrowRight' : 'ArrowLeft';
  let next = null;

  if (event.key === forward || event.key === 'ArrowDown') next = (activeIndex + 1) % count;
  else if (event.key === backward || event.key === 'ArrowUp')
    next = (activeIndex - 1 + count) % count;
  else if (event.key === 'Home') next = 0;
  else if (event.key === 'End') next = count - 1;

  if (next === null) return;

  event.preventDefault();
  onSelect(next);
  const tabs = event.currentTarget.querySelectorAll('[role="tab"]');
  tabs[next]?.focus();
}
