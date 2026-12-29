import { projects, type Technology } from '../../content/content';
import { getPicture } from '../../utils/getPicture';
import { onPhones } from '../../utils/onPhones';
import CoverImage from '../CoverImage/CoverImage';
import { Link } from '../Link/Link';
import * as Logos from '../Logo/Logos';
import { MDXContent } from '../MDXContent/MDXContent';
import styles from './Card.module.css';

const LOGOS: Record<string, React.ComponentType> = {
  graphql: Logos.GraphQL,
  react: Logos.React,
  typescript: Logos.TypeScript,
};

type Props = {
  technology: Technology;
  /** Loads the first picture right away, for the card at the top of the page. */
  preload: boolean;
};

const Card = ({ technology, preload }: Props) => {
  const { title, slug, featured } = technology;
  const Logo = LOGOS[slug];

  return (
    <li
      className={styles.card}
      style={{ '--card-background': featured.background }}
    >
      <div className={styles.header}>
        <div className={styles.logo}>{Logo && <Logo />}</div>

        <ul className={styles.projects} aria-label={`Projects with ${title}`}>
          {projects
            .filter(({ tech }) => tech.some((tag) => tag === slug))
            .map((project, index) => (
              <li key={project.slug}>
                <Link href={`/projects/${project.slug}`}>
                  <CoverImage
                    {...getPicture(project, project.featured.src)}
                    alt={project.title}
                    background={project.featured.background}
                    fit={project.featured.fit}
                    sizes={`(width >= 48em) 232px, ${onPhones(45)}`}
                    variant="card"
                    preload={preload && index === 0}
                  />
                </Link>
              </li>
            ))}
        </ul>
      </div>

      <div className={styles.content}>
        <h2>
          <strong>{title}</strong>
        </h2>

        <MDXContent entry={technology} />
      </div>
    </li>
  );
};

export default Card;
