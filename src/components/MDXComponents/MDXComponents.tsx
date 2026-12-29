import type { PropsWithChildren } from 'react';
import { getURISafeString } from '../../utils/getURISafeString';
import { PieChart } from '../PieChart/PieChart';
import { Socials } from '../Socials/Socials';
import styles from './MDXComponents.module.css';

const HeadingH1 = ({ children }: PropsWithChildren) => (
  <h1 className={styles.h1}>{children}</h1>
);

const HeadingH2 = ({ children }: PropsWithChildren) => (
  <h2 className={styles.h2} id={getURISafeString(children)}>
    {children}
  </h2>
);

const HeadingH3 = ({ children }: PropsWithChildren) => (
  <h3 className={styles.h3} id={getURISafeString(children)}>
    {children}
  </h3>
);

const HeadingH4 = ({ children }: PropsWithChildren) => (
  <h4 className={styles.h4}>{children}</h4>
);

const Text = ({ children }: PropsWithChildren) => (
  <p className={styles.text}>{children}</p>
);

const List = ({ children }: PropsWithChildren) => (
  <ul className={styles.list}>{children}</ul>
);

const ListItem = ({ children }: PropsWithChildren) => (
  <li className={styles.listItem}>{children}</li>
);

/** Components for MDX content that do not depend on the file they are used in. */
const MDXComponents = {
  PieChart,
  Socials,
  h1: HeadingH1,
  h2: HeadingH2,
  h3: HeadingH3,
  h4: HeadingH4,
  p: Text,
  ul: List,
  li: ListItem,
};

export default MDXComponents;
