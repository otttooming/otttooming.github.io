const STORAGE_KEY = 'theme';

/** Runs before the first paint, so that a stored choice never flashes the other theme. */
export const restoreThemeScript = `try{const theme=localStorage.getItem('${STORAGE_KEY}');if(theme==='light'||theme==='dark')document.documentElement.dataset.theme=theme}catch{}`;

export const toggleTheme = () => {
  const root = document.documentElement;
  const current = getComputedStyle(root).getPropertyValue('--theme').trim();
  const theme = current === 'dark' ? 'light' : 'dark';

  root.dataset.theme = theme;

  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Storage can be blocked. The choice then lasts until the next page load.
  }
};
