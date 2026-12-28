import { Metadata } from 'next';
import CoverImage from '../../components/CoverImage/CoverImage';
import Layout from '../../components/Layout/Layout';
import { PageIntro } from '../../components/PageIntro/PageIntro';
import { getProjects } from '../../services/getProjects';
import { ProjectItem } from './_components/ProjectItem';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Projects | Personal portfolio - Ott',
};

export default async function Projects() {
  const projects = await getProjects();

  return (
    <Layout.Breakout as="main">
      <PageIntro>
        <h1>
          <strong>Some projects</strong> I have been involved in
        </h1>

        <p>All of the projects have been a team collaboration and effort.</p>

        <p>
          I have been thoroughly fortunate to have been given the opportunity to
          work with some amazing people.
        </p>
      </PageIntro>

      <ol className={styles.list}>
        {projects.map(({ slug, title, kind, company, featured }, index) => (
          <ProjectItem
            key={slug}
            slug={slug}
            title={title}
            kind={kind}
            company={company}
          >
            <CoverImage
              src={`/content/projects/${slug}/${featured.src}`}
              height={featured.height}
              width={featured.width}
              background={featured.background}
              alt={title}
              fit={featured.fit}
              variant="list"
              sizes="(width >= 48em) 463px, 100vw"
              priority={index === 0}
            />
          </ProjectItem>
        ))}
      </ol>
    </Layout.Breakout>
  );
}
