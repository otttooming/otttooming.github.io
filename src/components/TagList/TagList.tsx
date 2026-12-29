import { Link } from '../Link/Link';
import styles from './TagList.module.css';

interface TagListProps<Tag extends string> {
  tags: Tag[];
  mapping: Record<Tag, { title: string; url: string }>;
}

const TagList = <Tag extends string>({ tags, mapping }: TagListProps<Tag>) => {
  return (
    <ul className={styles.list}>
      {Array.from(new Set(tags), (key) => (
        <li key={key}>
          <Link href={mapping[key].url} variant="button">
            {mapping[key].title}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default TagList;
