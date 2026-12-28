import Image from 'next/image';
import portrait from '../../images/portrait-ott.jpg';
import styles from './Portrait.module.css';

export const Portrait = () => (
  <Image
    src={portrait}
    className={styles.image}
    alt="Ott Tooming"
    sizes="(width >= 48em) 403px, calc(100vw - 32px)"
    priority={true}
  />
);
