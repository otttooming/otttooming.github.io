'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type Props = {
  href: string;
  className?: string;
};

/** Marks the current page, or the section that the current page is in. */
export const NavLink = ({
  href,
  className,
  children,
}: React.PropsWithChildren<Props>) => {
  const path = usePathname();
  const isSection = path.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      className={className}
      aria-current={path === href ? 'page' : isSection || undefined}
    >
      {children}
    </Link>
  );
};
