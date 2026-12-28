import { Children, isValidElement, PropsWithChildren, ReactNode } from 'react';
import { Entry } from '../../content/content';
import { isRelativeLink } from '../../utils/links';
import Illustration from '../Illustration/Illustration';
import { Link } from '../Link/Link';
import MasonryGallery from '../MasonryGallery/MasonryGallery';

export interface ContentImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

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
export const MDXContent = ({
  entry: { Content, path, images },
}: {
  entry: Entry;
}) => {
  const getUrl = (url: string) =>
    isRelativeLink(url) ? `${path}/${url}` : url;

  const getImages = (children: ReactNode): ContentImage[] =>
    findImages(children).map(({ src, alt }) => ({
      src: getUrl(src),
      alt,
      ...images[src],
    }));

  return (
    <Content
      components={{
        a: ({ href = '', children }: PropsWithChildren<{ href?: string }>) => (
          <Link href={getUrl(href)} variant="text">
            {children}
          </Link>
        ),
        MasonryGallery: ({ children }: PropsWithChildren) => (
          <MasonryGallery images={getImages(children)} />
        ),
        Illustration: ({ children }: PropsWithChildren) => (
          <Illustration image={getImages(children)[0]} />
        ),
      }}
    />
  );
};
