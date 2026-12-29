import { socialTags } from '../../constants/social';
import TagList from '../TagList/TagList';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <TagList tags={socialTags} />

      <small>
        <span className={styles.copyleft}>©</span>
        Ott Tooming
      </small>
    </footer>
  );
};

export default Footer;
