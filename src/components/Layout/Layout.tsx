import { PropsWithChildren } from 'react';
import styles from './Layout.module.css';

const Breakout = ({
  children,
  as: ComponentTag = 'section',
}: PropsWithChildren<{
  as?: React.ElementType;
}>) => <ComponentTag className={styles.breakout}>{children}</ComponentTag>;

export default {
  Breakout,
};
