import { Metadata } from 'next';
import Layout from '../../components/Layout/Layout';
import { PageIntro } from '../../components/PageIntro/PageIntro';
import { projects } from '../../content/content';
import { ProjectItem } from './_components/ProjectItem';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Projects',
};

export default function Projects() {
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
        {projects.map((project, index) => (
          <ProjectItem
            key={project.slug}
            project={project}
            preload={index === 0}
          />
        ))}
      </ol>
    </Layout.Breakout>
  );
}
