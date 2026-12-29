import Image from 'next/image';
import portrait from '../../images/portrait-ott.jpg';
import { onPhones } from '../../utils/onPhones';
import styles from './Portrait.module.css';

export const Portrait = () => (
  <Image
    src={portrait}
    className={styles.image}
    alt="Ott Tooming"
    sizes={`(width >= 48em) 403px, ${onPhones(92)}`}
    preload={true}
  />
);
