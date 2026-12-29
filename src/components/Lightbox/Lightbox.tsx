import Image from 'next/image';
import { useId } from 'react';
import type { ContentImage } from '../../content/content';
import styles from './Lightbox.module.css';

type Props = {
  image: ContentImage;
  /** How wide the image is before it opens. */
  sizes: string;
};

/**
 * An image that opens at full size. Browsers do all of the work, so this needs
 * no client JavaScript. A click anywhere or the Escape key closes it again.
 */
export const Lightbox = ({ image, sizes }: Props) => {
  const id = useId();

  return (
    <>
      <button
        type="button"
        className={styles.open}
        command="show-modal"
        commandfor={id}
        aria-label={`Enlarge image: ${image.alt}`}
      >
        <Image {...image} sizes={sizes} />
      </button>

      <dialog
        id={id}
        className={styles.dialog}
        closedby="any"
        aria-label={image.alt}
      >
        <button
          type="button"
          className={styles.close}
          command="close"
          commandfor={id}
          aria-label="Close"
        >
          <Image {...image} sizes="100vw" />
        </button>
      </dialog>
    </>
  );
};
