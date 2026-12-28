import CoverImage from '../../../components/CoverImage/CoverImage';
import { Link } from '../../../components/Link/Link';
import Logo from '../../../components/Logo/Logo';
import { Project } from '../../../content/content';
import { truncate } from '../../../utils/truncate';
import { ProjectHeader } from './ProjectHeader';
import styles from './ProjectItem.module.css';

type Props = {
  project: Project;
  /** Loads the picture right away, for the project at the top of the page. */
  preload: boolean;
};

export const ProjectItem = ({ project, preload }: Props) => {
  const { title, slug, path, company, kind, excerpt, featured } = project;

  return (
    <li className={styles.item}>
      <div className={styles.picture}>
        <Link href={`/projects/${slug}`}>
          <CoverImage
            src={`${path}/${featured.src}`}
            height={featured.height}
            width={featured.width}
            background={featured.background}
            alt={title}
            fit={featured.fit}
            variant="list"
            sizes="(width >= 48em) 463px, 100vw"
            preload={preload}
          />
        </Link>
      </div>

      <div>
        <Logo name={company} />

        <Link href={`/projects/${slug}`}>
          <ProjectHeader title={title} kind={kind} as="h2" />
        </Link>

        <p className={styles.excerpt}>{truncate(excerpt, 72)}</p>
      </div>
    </li>
  );
};
