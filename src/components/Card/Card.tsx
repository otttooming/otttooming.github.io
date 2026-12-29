import { projects, Technology } from '../../content/content';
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

const Card = ({ technology }: { technology: Technology }) => {
  const { title, slug, featured } = technology;
  const Logo = LOGOS[slug];

  return (
    <li
      className={styles.card}
      style={
        { '--card-background': featured.background } as React.CSSProperties
      }
    >
      <div className={styles.header}>
        <div className={styles.logo}>{Logo && <Logo />}</div>

        <ul className={styles.projects} aria-label={`Projects with ${title}`}>
          {projects
            .filter(({ tech }) => tech.some((tag) => tag === slug))
            .map(({ slug, title, path, images, featured }) => (
              <li key={slug}>
                <Link href={`/projects/${slug}`}>
                  <CoverImage
                    alt={title}
                    src={`${path}/${featured.src}`}
                    background={featured.background}
                    {...images[featured.src]}
                    sizes={`(width >= 48em) 232px, ${onPhones(45)}`}
                    fit={featured.fit}
                    variant="card"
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
