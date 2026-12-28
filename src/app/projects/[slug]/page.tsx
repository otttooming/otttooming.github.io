import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CoverImage from '../../../components/CoverImage/CoverImage';
import { ExternalLink } from '../../../components/Icons/Icons';
import Layout from '../../../components/Layout/Layout';
import Logo from '../../../components/Logo/Logo';
import { MDXContent } from '../../../components/MDXContent/MDXContent';
import TagList from '../../../components/TagList/TagList';
import { techTags } from '../../../constants/tech';
import { projects } from '../../../content/content';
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
  const { title, excerpt } = await getProject(params);

  return { title, description: truncate(excerpt, 155) };
}

export default async function ProjectPage({ params }: Props) {
  const project = await getProject(params);
  const { title, link, company, kind, tech, path, featured } = project;
  const { src, height, width, background, fit } = featured;

  return (
    <main>
      <Layout.Breakout as="article">
        <figure className={styles.cover}>
          <CoverImage
            alt={title}
            src={`${path}/${src}`}
            height={height}
            width={width}
            background={background}
            fit={fit}
            variant="page"
            sizes="(width >= 64em) 992px, 100vw"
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

          <TagList tags={tech} mapping={techTags} />
        </header>

        <MDXContent entry={project} />
      </Layout.Breakout>
    </main>
  );
}
