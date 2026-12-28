import NextLink from 'next/link';
import { PropsWithChildren } from 'react';
import { getIsExternalLink } from '../../utils/getIsExternalLink';
import { ExternalLink } from '../Icons/Icons';
import styles from './Link.module.css';

type Props = {
  href: string;
  variant?: 'base' | 'button';
};

export const Link = ({
  children,
  href,
  variant = 'base',
}: PropsWithChildren<Props>) => {
  if (getIsExternalLink(href)) {
    return (
      <a
        href={href}
        className={styles[variant]}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}

        {variant === 'button' && (
          <ExternalLink size={14} className={styles.icon} />
        )}
      </a>
    );
  }

  return (
    <NextLink href={href} className={styles[variant]}>
      {children}
    </NextLink>
  );
};
