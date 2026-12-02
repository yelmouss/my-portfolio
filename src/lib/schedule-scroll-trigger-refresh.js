let refreshFrame = 0;

export function scheduleScrollTriggerRefresh(ScrollTrigger) {
  if (refreshFrame) return;

  refreshFrame = requestAnimationFrame(() => {
    refreshFrame = 0;
    ScrollTrigger.refresh();
  });
}
