import type { PropsWithChildren } from 'react';
import styles from './PageIntro.module.css';

/** The title and opening text at the top of a list page. */
export const PageIntro = ({ children }: PropsWithChildren) => (
  <header className={styles.intro}>{children}</header>
);
