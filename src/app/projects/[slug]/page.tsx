import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CoverImage from '../../../components/CoverImage/CoverImage';
import { ExternalLink } from '../../../components/Icons/Icons';
import Layout from '../../../components/Layout/Layout';
import Logo from '../../../components/Logo/Logo';
import { MDXContent } from '../../../components/MDXContent/MDXContent';
import TagList from '../../../components/TagList/TagList';
import { techTags } from '../../../constants/tech';
import { projects } from '../../../content/content';
import { getPicture } from '../../../utils/getPicture';
import { getSharing } from '../../../utils/getSharing';
import { onPhones } from '../../../utils/onPhones';
import { truncate } from '../../../utils/truncate';
import { ProjectHeader } from '../_components/ProjectHeader';
import styles from './page.module.css';

type Props = PageProps<'/projects/[slug]'>;

export const dynamicParams = false;

export const generateStaticParams = () =>
  projects.map(({ slug }) => ({ slug }));

const getProject = async (params: Props['params']) => {
  const { slug } = await params;

  return projects.find((project) => project.slug === slug) ?? notFound();
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await getProject(params);
  const { title, excerpt, featured } = project;

  return {
    title,
    description: truncate(excerpt, 155),
    ...getSharing(
      getPicture(project, featured.src),
      title,
      'summary_large_image',
    ),
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = await getProject(params);
  const { title, link, company, kind, tech, featured } = project;

  return (
    <main>
      <Layout.Breakout as="article">
        <figure className={styles.cover}>
          <CoverImage
            alt={title}
            {...getPicture(project, featured.src)}
            background={featured.background}
            fit={featured.fit}
            variant="page"
            sizes={`(width >= 64em) 992px, ${onPhones(100)}`}
            preload={true}
          />

          <a
            href={link}
            className={styles.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            Link to project
            <ExternalLink size={16} />
          </a>
        </figure>

        <header className={styles.header}>
          <Logo name={company} />

          <ProjectHeader as="h1" title={title} kind={kind} />

          <TagList
            tags={Array.from(new Set(tech), (slug) => ({
              title: techTags[slug],
            }))}
          />
        </header>

        <MDXContent entry={project} />
      </Layout.Breakout>
    </main>
  );
}
