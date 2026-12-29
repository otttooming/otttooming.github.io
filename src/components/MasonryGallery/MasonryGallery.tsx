import { Lightbox } from '../Lightbox/Lightbox';
import { onPhones } from '../../utils/onPhones';
import { ContentImage } from '../MDXContent/MDXContent';
import styles from './MasonryGallery.module.css';

const MAX_COLUMNS = 4;

const MasonryGallery = ({ images }: { images: ContentImage[] }) => {
  const columns = Math.min(images.length, MAX_COLUMNS);

  return (
    <ul
      className={styles.gallery}
      style={{ '--columns': columns } as React.CSSProperties}
    >
      {images.map((image, index) => (
        <li key={index} className={styles.item}>
          <Lightbox
            image={image}
            sizes={`(width >= 1280px) 300px, (width >= 964px) 33vw, (width >= 648px) 50vw, ${onPhones(100)}`}
          />
        </li>
      ))}
    </ul>
  );
};

export default MasonryGallery;
