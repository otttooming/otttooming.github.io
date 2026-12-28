import styles from './Logo.module.css';
import { Gtap, Iglu, Khk, Pethealth, Pipedrive, Voog } from './Logos';

type Size = 'default' | 'medium' | 'large';

const LOGOS: Record<
  string,
  [React.ComponentType<{ className?: string }>, Size]
> = {
  voog: [Voog, 'default'],
  iglu: [Iglu, 'large'],
  gtap: [Gtap, 'default'],
  pipedrive: [Pipedrive, 'default'],
  pethealth: [Pethealth, 'large'],
  khk: [Khk, 'medium'],
};

type LogoProps = {
  name: string;
};

const Logo = ({ name }: LogoProps) => {
  const [Component, size] = LOGOS[name];

  return <Component className={styles[size]} />;
};

export default Logo;
