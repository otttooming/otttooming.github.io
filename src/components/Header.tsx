import NextLink from 'next/link';
import DarkMode from './DarkMode/DarkMode';
import styles from './Header.module.css';
import { BookOpen, Tool, User, Wind } from './Icons/Icons';

const PAGES = [
  { href: '/about/me', label: 'About', Icon: User },
  { href: '/technologies', label: 'Tech', Icon: Tool },
  { href: '/projects', label: 'Projects', Icon: BookOpen },
];

const Header = () => (
  <header>
    <nav>
      <ul className={styles.list}>
        <li>
          <NextLink href="/" className={styles.link}>
            <Wind />
            Ott
          </NextLink>
        </li>

        {PAGES.map(({ href, label, Icon }) => (
          <li key={href}>
            <NextLink href={href} className={styles.link}>
              <Icon />
              <span className={styles.label}>{label}</span>
            </NextLink>
          </li>
        ))}

        <li>
          <DarkMode />
        </li>
      </ul>
    </nav>
  </header>
);

export default Header;
