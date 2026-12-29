import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CoverImage from '../../../components/CoverImage/CoverImage';
import Layout from '../../../components/Layout/Layout';
import { MDXContent } from '../../../components/MDXContent/MDXContent';
import { about } from '../../../content/content';
import { getPicture } from '../../../utils/getPicture';
import { truncate } from '../../../utils/truncate';
import styles from './page.module.css';

type Props = PageProps<'/about/[slug]'>;

export const dynamicParams = false;

export const generateStaticParams = () => about.map(({ slug }) => ({ slug }));

const getEntry = async (params: Props['params']) => {
  const { slug } = await params;

  return about.find((entry) => entry.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { title, excerpt } = await getEntry(params);

  return { title, description: truncate(excerpt, 155) };
}

export default async function AboutPage({ params }: Props) {
  const entry = await getEntry(params);
  const { illustration, alt } = entry.featured;

  return (
    <main className={styles.page}>
      <Layout.Breakout as="article">
        <figure className={styles.cover}>
          <CoverImage
            alt={alt}
            {...getPicture(entry, illustration)}
            fit="contain"
            variant="illustration"
            sizes="100vw"
            preload={true}
          />
        </figure>

        <MDXContent entry={entry} />
      </Layout.Breakout>
    </main>
  );
}
