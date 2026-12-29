/**
 * Runs in the page itself, before the first paint. A stored choice then never
 * flashes the other theme, and the button works before React has loaded.
 */
const startTheme = () => {
  const key = 'theme';
  const root = document.documentElement;

  try {
    const theme = localStorage.getItem(key);

    if (theme === 'light' || theme === 'dark') {
      root.dataset.theme = theme;
    }
  } catch {
    // Storage can be blocked. A choice then lasts until the next page load.
  }

  document.addEventListener('click', ({ target }) => {
    if (!(target instanceof Element && target.closest('[data-toggle-theme]'))) {
      return;
    }

    const current = getComputedStyle(root).getPropertyValue('--theme').trim();
    const theme = current === 'dark' ? 'light' : 'dark';

    root.dataset.theme = theme;

    try {
      localStorage.setItem(key, theme);
    } catch {}
  });
};

export const themeScript = `(${startTheme})()`;
