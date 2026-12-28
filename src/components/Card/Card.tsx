import { MDXRemote } from 'next-mdx-remote-client/rsc';
import { getProjects } from '../../services/getProjects';
import CoverImage from '../CoverImage/CoverImage';
import * as logosImport from '../Logo/Logos';
import MDXComponents from '../MDXComponents/MDXComponents';
import { getMatchingProjects } from './Card.helpers';
import styles from './Card.module.css';

const LOGOS = Object.fromEntries(
  Object.entries(logosImport).map(([key, value]) => [key.toLowerCase(), value]),
);

export interface CardProps {
  title: string;
  slug: string;
  source: string;
  featured: { background?: string };
  projects: Awaited<ReturnType<typeof getProjects>>;
}

const Item = ({ slug, featured, title }: CardProps['projects'][number]) => {
  const { src, height, width, background, fit } = featured;

  return (
    <li className={styles.project}>
      <CoverImage
        alt={title}
        src={`/content/projects/${slug}/${src}`}
        background={background}
        height={height}
        width={width}
        sizes="320px"
        fit={fit}
        variant="card"
      />
    </li>
  );
};

const Card = ({ title, slug, featured, source, projects }: CardProps) => {
  const matchingProjects = getMatchingProjects(projects, title);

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
          {matchingProjects.map((item) => (
            <Item key={item.slug} {...item} />
          ))}
        </ul>
      </div>

      <div className={styles.content}>
        <h2>
          <strong>{title}</strong>
        </h2>

        <MDXRemote
          options={{ parseFrontmatter: true }}
          components={MDXComponents}
          source={source}
        />
      </div>
    </li>
  );
};

export default Card;
