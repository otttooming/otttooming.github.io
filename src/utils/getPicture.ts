import type { Entry, Picture } from '../content/content';

/** A picture in the folder of a content file, with its address and size. */
export const getPicture = ({ path, images }: Entry, name: string): Picture => {
  const size = images[name];

  if (!size) {
    throw new Error(`${path} has no picture ${name}`);
  }

  return { src: `${path}/${name}`, ...size };
};
