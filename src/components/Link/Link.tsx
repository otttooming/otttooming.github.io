import NextLink from 'next/link';
import { PropsWithChildren } from 'react';
import { isExternalLink, isFile } from '../../utils/links';
import { ExternalLink } from '../Icons/Icons';
import styles from './Link.module.css';

type Props = {
  href: string;
  variant?: 'base' | 'button' | 'text';
};

export const Link = ({
  children,
  href,
  variant = 'base',
}: PropsWithChildren<Props>) => {
  if (isExternalLink(href)) {
    return (
      <a
        href={href}
        className={styles[variant]}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}

        {variant !== 'base' && (
          <ExternalLink size={14} className={styles.icon} />
        )}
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
