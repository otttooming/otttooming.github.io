import NextLink from 'next/link';
import { PropsWithChildren, ReactNode } from 'react';
import { isExternalLink, isFile } from '../../utils/links';
import { ExternalLink } from '../Icons/Icons';
import styles from './Link.module.css';

type Props = {
  href: string;
  variant?: 'base' | 'button' | 'text';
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
        {variant === 'text' && withIcon(children)}

        {variant === 'button' && (
          <>
            {children}
            <ExternalLink size={14} />
          </>
        )}

        {variant === 'base' && children}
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
