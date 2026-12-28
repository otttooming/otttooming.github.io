import NextLink from 'next/link';
import { getIsExternalLink } from '../../utils/getIsExternalLink';
import { getIsDocument } from '../../utils/getLinkType';
import { getURISafeString } from '../../utils/getURISafeString';
import { ExternalLink } from '../Icons/Icons';
import Illustration from '../Illustration/';
import MasonryGallery from '../MasonryGallery/MasonryGallery';
import { PieChart } from '../PieChart/PieChart';
import {
  AnchorHTMLAttributes,
  HTMLAttributes,
  isValidElement,
  PropsWithChildren,
} from 'react';
import styles from './MDXComponents.module.css';
import { Socials } from '../Socials/Socials';

const HeadingH1 = ({ children }: PropsWithChildren) => (
  <h1 className={styles.h1}>{children}</h1>
);

export const HeadingH2 = ({
  children,
  ...restProps
}: PropsWithChildren<HTMLAttributes<HTMLHeadingElement>>) => (
  <h2 {...restProps} className={styles.h2} id={getURISafeString(children)}>
    {children}
  </h2>
);

export const HeadingH3 = ({
  children,
  ...restProps
}: PropsWithChildren<HTMLAttributes<HTMLHeadingElement>>) => (
  <h3 {...restProps} className={styles.h3} id={getURISafeString(children)}>
    {children}
  </h3>
);

const HeadingH4 = ({ children }: PropsWithChildren) => (
  <h4 className={styles.h4}>{children}</h4>
);

const List = ({ children }: PropsWithChildren) => (
  <ul className={styles.list}>{children}</ul>
);

const ListItem = ({ children }: PropsWithChildren) => (
  <li className={styles.listItem}>{children}</li>
);

const internalOrExternalLink =
  (isPlainHrefTag: boolean) =>
  ({
    href,
    className,
    ...restProps
  }: AnchorHTMLAttributes<HTMLAnchorElement>) => {
    if (isPlainHrefTag) {
      return <a href={href} className={className} {...restProps} />;
    }

    return <NextLink href={href || ''} className={className} {...restProps} />;
  };

export const Link = ({
  children,
  href = '',
  className,
  ...restProps
}: PropsWithChildren<AnchorHTMLAttributes<HTMLAnchorElement>>) => {
  const isExternal = getIsExternalLink(href);
  const isPlainHrefTag = [getIsDocument(href), isExternal].some(Boolean);

  const CustomLink = internalOrExternalLink(isPlainHrefTag);

  return (
    <CustomLink href={href} className={styles.link} {...restProps}>
      {children}
      {isExternal && (
        <ExternalLink size={14} className={styles.linkIcon} />
      )}
    </CustomLink>
  );
};

function isImageTag(props: unknown) {
  return typeof props === 'object' && props !== null && 'src' in props;
}

export const Text = ({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) => {
  if (isValidElement(children) && isImageTag(children.props)) {
    return children;
  }

  return (
    <p {...props} className={styles.text}>
      {children}
    </p>
  );
};

const MDXComponents = {
  MasonryGallery,
  PieChart,
  Illustration,
  Socials,
  h1: HeadingH1,
  h2: HeadingH2,
  h3: HeadingH3,
  h4: HeadingH4,
  ul: List,
  li: ListItem,
  p: Text,
  a: Link,
};

export default MDXComponents;
