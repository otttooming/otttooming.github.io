import styles from './DarkMode.module.css';

/** The script in `theme.ts` handles the click. */
const DarkMode = () => (
  <button
    type="button"
    className={styles.button}
    aria-label="Toggle dark mode"
    data-toggle-theme
  >
    <span className={styles.icon} />
  </button>
);

export default DarkMode;
