import { PropsWithChildren } from 'react';
import styles from './Illustration.module.css';

const Illustration = ({ children }: PropsWithChildren) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.content}>{children}</div>
    </div>
  );
};

export default Illustration;
