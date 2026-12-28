import { PropsWithChildren } from 'react';
import { Link } from '../../../components/Link/Link';
import Logo from '../../../components/Logo/Logo';
import { ProjectHeader } from './ProjectHeader';
import styles from './ProjectItem.module.css';

interface ProjectItemProps {
  title: string;
  slug: string;
  company: string;
  kind: string;
}

export const ProjectItem = ({
  title,
  slug,
  company,
  kind,
  children,
}: PropsWithChildren<ProjectItemProps>) => {
  return (
    <li className={styles.item}>
      <div className={styles.picture}>
        <Link href={`/projects/${slug}`}>{children}</Link>
      </div>

      <div>
        <Logo name={company} />

        <Link href={`/projects/${slug}`}>
          <ProjectHeader title={title} kind={kind} as="h2" />
        </Link>
      </div>
    </li>
  );
};
