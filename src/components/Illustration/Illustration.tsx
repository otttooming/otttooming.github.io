import Image from 'next/image';
import type { ContentImage } from '../../content/content';
import styles from './Illustration.module.css';

const Illustration = ({ image }: { image: ContentImage }) => {
  return (
    <div className={styles.wrapper}>
      <Image {...image} className={styles.image} />
    </div>
  );
};

export default Illustration;
