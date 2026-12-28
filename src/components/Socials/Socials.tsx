import { socialTags } from '../../constants/social';
import TagList from '../TagList/TagList';
import styles from './Socials.module.css';

const TAGS = Object.keys(socialTags);

export const Socials = () => {
  return (
    <div className={styles.socials}>
      <TagList tags={TAGS} mapping={socialTags} />
    </div>
  );
};
