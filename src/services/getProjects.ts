import { readDirNames } from '../utils/fs';
import { readPost } from './readPost';

type Frontmatter = {
  title: string;
  date: string;
  slug: string;
  featured: {
    src: string;
    background?: string;
    fit?: 'contain' | 'cover';
    height: number;
    width: number;
  };
  link: string;
  company: string;
  kind: string;
  tech: string[];
};

export const getProjects = async () => {
  const directories = await readDirNames('public/content/projects');

  return (
    await Promise.all(
      directories.map(async (slug) => {
        const post =
          await readPost<Frontmatter>`public/content/projects/${slug}`;

        return {
          slug,
          ...post,
        };
      }),
    )
  ).toSorted((a, b) => b.date.localeCompare(a.date));
};
