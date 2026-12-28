import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CoverImage from '../../../components/CoverImage/CoverImage';
import Layout from '../../../components/Layout/Layout';
import { MDXContent } from '../../../components/MDXContent/MDXContent';
import { about } from '../../../content/content';
import styles from './page.module.css';

export const dynamicParams = false;

export const generateStaticParams = () => about.map(({ slug }) => ({ slug }));

export const metadata: Metadata = {
  title: 'About me | Personal portfolio - Ott',
};

export default async function AboutPage({
  params,
}: PageProps<'/about/[slug]'>) {
  const { slug } = await params;
  const entry = about.find((item) => item.slug === slug) ?? notFound();
  const { illustration, height, width, alt } = entry.featured;

  return (
    <main>
      <Layout.Breakout as="article">
        <figure className={styles.cover}>
          <CoverImage
            alt={alt}
            src={`${entry.path}/${illustration}`}
            height={height}
            width={width}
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
