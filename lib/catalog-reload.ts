// Serialized into +html so it runs before Expo Router reads the initial URL.
// Keep this function self-contained: the inline script has no module imports.
export function clearReloadedPlateSearch() {
  try {
    const url = new URL(window.location.href);
    if (!['/', '/index.html', '/catalog', '/catalog/', '/catalog.html'].includes(url.pathname)) return;
    // Static hosts also serve index.html directly, but Expo only routes "/".
    const original = url.href;
    if (url.pathname === '/index.html') url.pathname = '/';
    const navigation = window.performance?.getEntriesByType?.('navigation')[0] as PerformanceNavigationTiming | undefined;
    if (navigation?.type === 'reload') {
      for (const key of ['left', 'digits', 'right']) {
        if (url.searchParams.has(key)) url.searchParams.delete(key);
      }
    }
    if (url.href !== original) window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
  } catch {
    // Missing timing APIs or restricted history must never prevent startup.
  }
}
