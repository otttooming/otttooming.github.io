import { MDXRemote } from 'next-mdx-remote-client/rsc';
import MDXComponents from '../../../components/MDXComponents/MDXComponents';
import { Metadata } from 'next';
import { readPost } from '../../../services/readPost';
import Layout from '../../../components/Layout/Layout';
import CoverImage from '../../../components/CoverImage/CoverImage';
import styles from './page.module.css';

type Frontmatter = {
  date: string;
  slug: string;
  featured: {
    illustration: string;
    width: number;
    height: number;
    alt: string;
  };
};

export const metadata: Metadata = {
  title: 'About me | Personal portfolio - Ott',
};

export default async function AboutPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const {
    source,
    featured: { illustration, height, width, alt },
  } = await readPost<Frontmatter>`public/content/about/${slug}`;

  return (
    <main>
      <Layout.Breakout as="article">
        <figure className={styles.cover}>
          <CoverImage
            alt={alt}
            src={`/content/about/${slug}/${illustration}`}
            height={height}
            width={width}
            fit="contain"
            variant="illustration"
            sizes="100vw"
            priority={true}
          />
        </figure>

        <MDXRemote
          options={{ parseFrontmatter: true }}
          components={MDXComponents}
          source={source}
        />
      </Layout.Breakout>
    </main>
  );
}
