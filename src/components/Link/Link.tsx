import type { Route } from 'next';
import NextLink from 'next/link';
import type { PropsWithChildren, ReactNode } from 'react';
import { isExternalLink, isFile } from '../../utils/links';
import { ExternalLink } from '../Icons/Icons';
import styles from './Link.module.css';

type Props<Address extends string> = {
  href: Route<Address>;
  variant?: 'base' | 'text';
};

/** Keeps the icon on the same line as the last word. */
const withIcon = (children: ReactNode) => {
  const icon = <ExternalLink size={14} className={styles.icon} />;

  if (typeof children !== 'string') {
    return (
      <>
        {children}
        {icon}
      </>
    );
  }

  const lastWord = children.lastIndexOf(' ') + 1;

  return (
    <>
      {children.slice(0, lastWord)}
      <span className={styles.lastWord}>
        {children.slice(lastWord)}
        {icon}
      </span>
    </>
  );
};

export const Link = <Address extends string>({
  children,
  href,
  variant = 'base',
}: PropsWithChildren<Props<Address>>) => {
  if (isExternalLink(href)) {
    return (
      <a
        href={href}
        className={styles[variant]}
        target="_blank"
        rel="noopener noreferrer"
      >
        {variant === 'text' ? withIcon(children) : children}
      </a>
    );
  }

  if (isFile(href)) {
    return (
      <a href={href} className={styles[variant]}>
        {children}
      </a>
    );
  }

  return (
    <NextLink href={href} className={styles[variant]}>
      {children}
    </NextLink>
  );
};
