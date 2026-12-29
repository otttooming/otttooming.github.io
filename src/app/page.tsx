import { Metadata } from 'next';
import Coop from '../components/Coop/Coop';
import Gallery from '../components/Gallery/Gallery';
import HexGrid from '../components/HexGrid/HexGrid';
import { GitHub, Linkedin, Twitter } from '../components/Icons/Icons';
import Layout from '../components/Layout/Layout';
import { Portrait } from '../components/Portrait/Portrait';
import { SITE_NAME, SITE_URL } from '../constants/site';
import { socialTags } from '../constants/social';
import portrait from '../images/portrait-ott.jpg';
import { getPreviewUrl } from '../utils/getSharing';
import styles from './page.module.css';

const Profile = ({
  href,
  icon,
  children,
}: React.PropsWithChildren<{ href: string; icon: React.ReactNode }>) => (
  <li>
    <a
      href={href}
      className={styles.profile}
      target="_blank"
      rel="noopener noreferrer"
    >
      <span className={styles.profileIcon}>{icon}</span>
      <span>{children}</span>
    </a>
  </li>
);

export const metadata: Metadata = {
  // The template in the layout does not apply here, as both are in one folder.
  title: `${SITE_NAME} | Front-end developer`,
  description: `${SITE_NAME} is a front-end developer, passionate about TypeScript, React, NodeJS, GraphQL and statically typed languages in general.`,
};

/** Tells search engines who this site is about, see https://schema.org/ProfilePage. */
const PROFILE = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  mainEntity: {
    '@type': 'Person',
    name: SITE_NAME,
    jobTitle: 'Front-end developer',
    url: SITE_URL,
    image: `${SITE_URL}${getPreviewUrl(portrait.src)}`,
    sameAs: Object.values(socialTags).map(({ url }) => url),
  },
};

const IndexPage = () => (
  <Layout.Breakout as="main">
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(PROFILE) }}
    />

    <section className={styles.hero}>
      <div className={styles.card}>
        <div>
          <h1>
            👋 Hi, I am <strong>Ott</strong>
          </h1>

          <p className={styles.tagline}>
            Front-end developer/<strong>student</strong>
          </p>

          <ul className={styles.profiles}>
            <Profile
              href="https://github.com/otttooming"
              icon={<GitHub size={20} />}
            >
              <strong>github.com</strong>/otttooming
            </Profile>

            <Profile
              href="https://www.linkedin.com/in/otttooming/"
              icon={<Linkedin size={16} />}
            >
              <strong>linkedin.com</strong>/in/otttooming
            </Profile>

            <Profile
              href="https://twitter.com/otttooming"
              icon={<Twitter size={16} />}
            >
              <strong>twitter.com</strong>/otttooming
            </Profile>
          </ul>
        </div>

        <Portrait />
      </div>
    </section>

    <section className={`${styles.segment} ${styles.passions}`}>
      <h2 className={styles.title}>
        <em>Passions</em>
        <strong>Animal welfare</strong> and my cats and dogs specifically
      </h2>

      <Gallery />
    </section>

    <section className={styles.experience}>
      <HexGrid />

      <div>
        <h2 className={styles.title}>
          <em>Experience</em>
          <strong>Tech stack</strong> that I currently use
        </h2>

        <p>
          Passionate about TypeScript, React, NodeJS, GraphQL and statically
          typed languages in general.
        </p>
      </div>
    </section>

    <section className={`${styles.segment} ${styles.industry}`}>
      <h2 className={styles.title}>
        <em>Industry</em>
        Some <strong>amazing companies </strong> I&apos;ve worked with
      </h2>

      <Coop />
    </section>
  </Layout.Breakout>
);

export default IndexPage;
