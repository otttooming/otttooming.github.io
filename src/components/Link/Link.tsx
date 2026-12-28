import NextLink from 'next/link';
import { PropsWithChildren } from 'react';
import { isExternalLink, isFile } from '../../utils/links';
import { ExternalLink } from '../Icons/Icons';
import styles from './Link.module.css';

const WORD_JOINER = '\u2060';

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
          <>
            {/* A word joiner keeps the icon on the same line as the last word. */}
            {WORD_JOINER}
            <ExternalLink size={14} className={styles.icon} />
          </>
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
