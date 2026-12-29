import type { Metadata } from 'next';
import Layout from '../components/Layout/Layout';
import { PageIntro } from '../components/PageIntro/PageIntro';

export const metadata: Metadata = {
  title: '404: Not found',
};

export default function NotFound() {
  return (
    <Layout.Breakout as="main">
      <PageIntro>
        <h1>NOT FOUND</h1>

        <p>You just hit a route that doesn&#39;t exist... the sadness.</p>
      </PageIntro>
    </Layout.Breakout>
  );
}
