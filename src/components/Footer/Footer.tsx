import { Social, socialTags } from '../../constants/social';
import TagList from '../TagList/TagList';
import styles from './Footer.module.css';

const SOCIAL_PROFILES = [Social.GITHUB, Social.LINKEDIN, Social.TWITTER];

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <TagList tags={SOCIAL_PROFILES} mapping={socialTags} />

      <small>
        <span className={styles.copyleft}>©</span>
        Ott Tooming
      </small>
    </footer>
  );
};

export default Footer;
