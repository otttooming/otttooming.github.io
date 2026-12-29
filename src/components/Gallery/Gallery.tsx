import bella from '/public/content/persons/bella/featured.jpeg';
import bobby from '/public/content/persons/bobby/featured.jpeg';
import gustav from '/public/content/persons/gustav/featured.jpeg';
import max from '/public/content/persons/max/featured.jpeg';
import ossu from '/public/content/persons/ossu/featured.jpeg';
import tondu from '/public/content/persons/tondu/featured.jpeg';

import Image from 'next/image';
import { onPhones } from '../../utils/onPhones';
import styles from './Gallery.module.css';

const images = [
  ['Bella', bella],
  ['Ossu', ossu],
  ['Gustav', gustav],
  ['Bobby', bobby],
  ['Max', max],
  ['Tondu', tondu],
] as const;

const Gallery = () => {
  return (
    <ul className={styles.gallery}>
      {images.map(([alt, src]) => {
        return (
          <li key={alt} className={styles.item}>
            <Image
              src={src}
              alt={alt}
              sizes={`(width >= 60em) 280px, ${onPhones(55)}`}
            />
          </li>
        );
      })}
    </ul>
  );
};

export default Gallery;
