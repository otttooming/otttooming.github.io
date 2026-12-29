'use client';

import type { Route } from 'next';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

type Props<Address extends string> = {
  href: Route<Address>;
  className?: string | undefined;
};

/** Marks the current page, or the section that the current page is in. */
export const NavLink = <Address extends string>({
  href,
  className,
  children,
}: React.PropsWithChildren<Props<Address>>) => {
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
