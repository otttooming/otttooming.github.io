import Image from 'next/image';
import { ContentImage } from '../MDXContent/MDXContent';
import styles from './Illustration.module.css';

const Illustration = ({ image }: { image: ContentImage }) => {
  return (
    <div className={styles.wrapper}>
      <Image {...image} className={styles.image} />
    </div>
  );
};

export default Illustration;
