import type { Route } from 'next';
import {
  Children,
  isValidElement,
  type PropsWithChildren,
  type ReactNode,
} from 'react';
import type { Entry } from '../../content/content';
import { getPicture } from '../../utils/getPicture';
import { isRelativeLink } from '../../utils/links';
import Illustration from '../Illustration/Illustration';
import { Link } from '../Link/Link';
import MasonryGallery from '../MasonryGallery/MasonryGallery';

/** Finds the images in MDX children, where paragraphs can be around them. */
const findImages = (children: ReactNode): { src: string; alt: string }[] =>
  Children.toArray(children).flatMap((child) => {
    if (
      !isValidElement<{ src?: string; alt?: string } & PropsWithChildren>(child)
    ) {
      return [];
    }

    const { src, alt = '', children } = child.props;

    return src ? [{ src, alt }] : findImages(children);
  });

/** Shows the text of a content file. Files are linked relative to its folder. */
export const MDXContent = ({ entry }: { entry: Entry }) => {
  // The test follows all links, as TypeScript cannot check those in a text.
  const getAddress = (url: string) =>
    (isRelativeLink(url) ? `${entry.path}/${url}` : url) as Route;

  const getImages = (children: ReactNode) =>
    findImages(children).map(({ src, alt }) => ({
      ...getPicture(entry, src),
      alt,
    }));

  return (
    <entry.Content
      components={{
        a: ({ href = '', children }: PropsWithChildren<{ href?: string }>) => (
          <Link href={getAddress(href)} variant="text">
            {children}
          </Link>
        ),
        MasonryGallery: ({ children }: PropsWithChildren) => (
          <MasonryGallery images={getImages(children)} />
        ),
        Illustration: ({ children }: PropsWithChildren) =>
          getImages(children).map((image, index) => (
            <Illustration key={index} image={image} />
          )),
      }}
    />
  );
};
