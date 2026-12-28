import { projects, Technology } from '../../content/content';
import CoverImage from '../CoverImage/CoverImage';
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
      <div
        className={styles.header}
        // biome-ignore lint/a11y/noNoninteractiveTabindex: lets keyboards scroll the pictures
        tabIndex={0}
        role="group"
        aria-label={`Projects with ${title}`}
      >
        <div className={styles.logo}>{Logo && <Logo />}</div>

        <ul className={styles.projects}>
          {projects
            .filter(({ tech }) => tech.includes(slug))
            .map(({ slug, title, path, featured }) => (
              <li key={slug} className={styles.project}>
                <CoverImage
                  alt={title}
                  src={`${path}/${featured.src}`}
                  background={featured.background}
                  height={featured.height}
                  width={featured.width}
                  sizes="320px"
                  fit={featured.fit}
                  variant="card"
                />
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
