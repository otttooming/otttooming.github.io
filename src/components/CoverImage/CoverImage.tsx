import Image from 'next/image';
import styles from './CoverImage.module.css';

type Props = {
  src: string;
  alt: string;
  height: number;
  width: number;
  sizes: string;
  /** How the image is used, which decides how tall it can get. */
  variant: 'page' | 'list' | 'card' | 'illustration';
  background?: string | null;
  fit?: 'contain' | 'cover';
  priority?: boolean;
};

const CoverImage = ({
  src,
  alt,
  height,
  width,
  sizes,
  variant,
  background,
  fit = 'cover',
  priority,
}: Props) => {
  return (
    <div
      className={`${styles.cover} ${styles[variant]}`}
      style={{ background: background ?? '#edf2f7' }}
    >
      <Image
        className={styles.image}
        height={height}
        width={width}
        alt={alt}
        src={src}
        sizes={sizes}
        priority={priority}
        style={{ objectFit: fit }}
      />
    </div>
  );
};

export default CoverImage;
