import { ExternalLink } from '../Icons/Icons';
import styles from './TagList.module.css';

type Tag = {
  title: string;
  /** Turns the tag into a link. */
  url?: string;
};

const TagList = ({ tags }: { tags: Tag[] }) => (
  <ul className={styles.list}>
    {tags.map(({ title, url }) => (
      <li key={title}>
        {url ? (
          <a
            href={url}
            className={styles.tag}
            target="_blank"
            rel="noopener noreferrer"
          >
            {title}
            <ExternalLink size={14} />
          </a>
        ) : (
          <span className={styles.tag}>{title}</span>
        )}
      </li>
    ))}
  </ul>
);

export default TagList;
