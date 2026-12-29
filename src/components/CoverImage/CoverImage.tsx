import Image from 'next/image';
import type { Picture } from '../../content/content';
import styles from './CoverImage.module.css';

type Props = Picture & {
  alt: string;
  sizes: string;
  /** How the image is used, which decides how tall it can get. */
  variant: 'page' | 'list' | 'card' | 'illustration';
  background?: string | undefined;
  fit?: 'contain' | 'cover' | undefined;
  preload?: boolean;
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
  preload = false,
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
        preload={preload}
        style={{ objectFit: fit }}
      />
    </div>
  );
};

export default CoverImage;
