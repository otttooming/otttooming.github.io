import DarkMode from './DarkMode/DarkMode';
import styles from './Header.module.css';
import { BookOpen, Tool, User, Wind } from './Icons/Icons';
import { NavLink } from './NavLink/NavLink';

const PAGES = [
  { href: '/about/me', label: 'About', Icon: User },
  { href: '/technologies', label: 'Tech', Icon: Tool },
  { href: '/projects', label: 'Projects', Icon: BookOpen },
] as const;

const Header = () => (
  <header>
    <a href="#content" className={styles.skip}>
      Skip to content
    </a>

    <nav>
      <ul className={styles.list}>
        <li>
          <NavLink href="/" className={styles.link}>
            <Wind />
            Ott
          </NavLink>
        </li>

        {PAGES.map(({ href, label, Icon }) => (
          <li key={href}>
            <NavLink href={href} className={styles.link}>
              <Icon />
              <span className={styles.label}>{label}</span>
            </NavLink>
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
