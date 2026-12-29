import { companies } from '../components/Logo/Logos';
import { kinds } from '../constants/kinds';
import { techTags } from '../constants/tech';
import {
  type Field,
  group,
  keyOf,
  listOf,
  number,
  oneOf,
  optional,
  text,
  textLike,
} from './fields';

interface ImageSize {
  width: number;
  height: number;
}

/** What `loader.mjs` and the MDX compiler make of a content file. */
interface ContentModule {
  default: React.ComponentType<{
    components?: Record<string, React.ElementType>;
  }>;
  frontmatter: unknown;
  excerpt: string;
  images: Record<string, ImageSize>;
}

export type Entry<Frontmatter = unknown> = Frontmatter & {
  /** The name of the folder, which is also the last part of the address. */
  slug: string;
  /** Where browsers find the files in the folder. */
  path: string;
  /** The first paragraph as plain text. */
  excerpt: string;
  /** The size of every image in the text and the frontmatter. */
  images: Record<string, ImageSize>;
  Content: ContentModule['default'];
};

const projectFields = group({
  title: text,
  date: textLike(/^\d{4}-\d{2}-\d{2}$/, '2026-12-31'),
  link: textLike(/^https?:\/\//, 'https://tooming.me'),
  company: keyOf(companies, 'src/components/Logo/Logos.tsx'),
  kind: keyOf(kinds, 'src/constants/kinds.ts'),
  tech: listOf(keyOf(techTags, 'src/constants/tech.ts')),
  featured: group({
    src: text,
    background: optional(text),
    fit: optional(oneOf('contain', 'cover')),
  }),
});

const technologyFields = group({
  title: text,
  order: number,
  featured: group({ background: text }),
});

const aboutFields = group({
  title: text,
  featured: group({ illustration: text, alt: text }),
});

export type Project = Entry<ReturnType<typeof projectFields>>;
export type Technology = Entry<ReturnType<typeof technologyFields>>;

const getFrontmatter = <Frontmatter>(
  file: string,
  { frontmatter }: ContentModule,
  fields: Field<Frontmatter>,
) => {
  try {
    return fields(frontmatter, '');
  } catch (error) {
    throw new Error(`${file.slice(1)}: ${(error as Error).message}`);
  }
};

const getEntries = <Frontmatter>(
  modules: Record<string, ContentModule>,
  fields: Field<Frontmatter>,
): Entry<Frontmatter>[] =>
  Object.entries(modules).map(([file, module]) => {
    const { default: Content, excerpt, images } = module;
    const path = file.slice('/public'.length, -'/index.mdx'.length);
    const slug = path.slice(path.lastIndexOf('/') + 1);

    return {
      ...getFrontmatter(file, module, fields),
      slug,
      path,
      excerpt,
      images,
      Content,
    };
  });

export const projects = getEntries(
  import.meta.glob('/public/content/projects/*/index.mdx', { eager: true }),
  projectFields,
).toSorted((a, b) => b.date.localeCompare(a.date));

export const technologies = getEntries(
  import.meta.glob('/public/content/technologies/*/index.mdx', { eager: true }),
  technologyFields,
).toSorted((a, b) => a.order - b.order);

export const about = getEntries(
  import.meta.glob('/public/content/about/*/index.mdx', { eager: true }),
  aboutFields,
);
