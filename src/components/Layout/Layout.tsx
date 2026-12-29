import type { PropsWithChildren } from 'react';
import styles from './Layout.module.css';

const Breakout = ({
  children,
  as: ComponentTag,
}: PropsWithChildren<{
  as: 'main' | 'article';
}>) => <ComponentTag className={styles.breakout}>{children}</ComponentTag>;

export default {
  Breakout,
};
