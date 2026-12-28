'use client';

import styles from './DarkMode.module.css';
import { toggleTheme } from './theme';

const DarkMode = () => (
  <button
    type="button"
    className={styles.button}
    onClick={toggleTheme}
    aria-label="Toggle dark mode"
  >
    <span className={styles.icon} />
  </button>
);

export default DarkMode;
