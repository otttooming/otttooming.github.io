import { Link } from '../Link/Link';
import * as Logos from '../Logo/Logos';
import styles from './HexGrid.module.css';

const TECH = [
  {
    href: 'https://www.typescriptlang.org/',
    Icon: Logos.TypeScript,
    color: '#007acc',
  },
  { href: 'https://redux.js.org/', Icon: Logos.Redux, color: '#764abc' },
  { href: 'https://www.gatsbyjs.org/', Icon: Logos.Gatsby, color: '#663399' },
  { href: 'https://reactjs.org/', Icon: Logos.React, color: '#20232a' },
  {
    href: 'https://graphql.org/',
    Icon: Logos.GraphQL,
    color: 'rgb(221 23 151 / 0.75)',
  },
] as const;

const HexGrid = () => {
  return (
    <ul className={styles.grid}>
      {TECH.map(({ href, Icon, color }) => (
        <li className={styles.item} key={href}>
          <Link href={href}>
            <span className={styles.hex} style={{ background: color }}>
              <Icon className={styles.icon} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default HexGrid;
