import styles from './Logo.module.css';
import { companies } from './Logos';

type LogoProps = {
  name: keyof typeof companies;
};

const Logo = ({ name }: LogoProps) => {
  const [Component, size] = companies[name];

  return <Component className={styles[size]} />;
};

export default Logo;
