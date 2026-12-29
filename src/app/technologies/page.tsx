import type { Metadata } from 'next';
import Card from '../../components/Card/Card';
import Layout from '../../components/Layout/Layout';
import { PageIntro } from '../../components/PageIntro/PageIntro';
import { technologies } from '../../content/content';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Technologies',
  description: 'Tech stack that I currently use',
};

export default function Technologies() {
  return (
    <Layout.Breakout as="main">
      <PageIntro>
        <h1>
          <strong>Tech stack</strong> that I currently use
        </h1>

        <p>
          Passionate about TypeScript, React, NodeJS, GraphQL and statically
          typed languages in general.
        </p>
      </PageIntro>

      <ol className={styles.list}>
        {technologies.map((technology, index) => (
          <Card
            key={technology.slug}
            technology={technology}
            preload={index === 0}
          />
        ))}
      </ol>
    </Layout.Breakout>
  );
}
