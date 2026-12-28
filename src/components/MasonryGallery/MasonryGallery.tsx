import { Children, PropsWithChildren } from 'react';
import ImageZoom from '../Image/Image.Zoom';
import styles from './MasonryGallery.module.css';

const MasonryGallery = ({ children }: PropsWithChildren) => {
  return (
    <div className={styles.wrapper}>
      {Children.map(children, (child) => (
        <ImageZoom>
          <div className={styles.item}>{child}</div>
        </ImageZoom>
      ))}
    </div>
  );
};

export default MasonryGallery;
