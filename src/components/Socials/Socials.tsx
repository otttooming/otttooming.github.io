import { socialTags } from '../../constants/social';
import TagList from '../TagList/TagList';
import styles from './Socials.module.css';

export const Socials = () => {
  return (
    <div className={styles.socials}>
      <TagList tags={socialTags} />
    </div>
  );
};
