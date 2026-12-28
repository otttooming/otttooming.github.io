interface ImageSize {
  width: number;
  height: number;
}

/** What `tools/content-loader.mjs` and the MDX compiler make of a content file. */
interface ContentModule<Frontmatter> {
  default: React.ComponentType<{
    components?: Record<string, React.ElementType>;
  }>;
  frontmatter: Frontmatter;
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
  /** The size of every image in the text. */
  images: Record<string, ImageSize>;
  Content: ContentModule<Frontmatter>['default'];
};

export type Project = Entry<{
  title: string;
  date: string;
  link: string;
  company: string;
  kind: string;
  tech: string[];
  featured: ImageSize & {
    src: string;
    background?: string | null;
    fit?: 'contain' | 'cover';
  };
}>;

export type Technology = Entry<{
  title: string;
  order: string;
  featured: { background: string };
}>;

export type About = Entry<{
  title: string;
  featured: ImageSize & { illustration: string; alt: string };
}>;

const getEntries = <Type extends Entry>(
  modules: Record<string, ContentModule<Omit<Type, keyof Entry>>>,
) =>
  Object.entries(modules).map(
    ([file, { default: Content, frontmatter, excerpt, images }]) => {
      const path = file.slice('/public'.length, -'/index.mdx'.length);
      const slug = path.slice(path.lastIndexOf('/') + 1);

      return { ...frontmatter, slug, path, excerpt, images, Content } as Type;
    },
  );

export const projects = getEntries<Project>(
  import.meta.glob('/public/content/projects/*/index.mdx', { eager: true }),
).toSorted((a, b) => b.date.localeCompare(a.date));

export const technologies = getEntries<Technology>(
  import.meta.glob('/public/content/technologies/*/index.mdx', { eager: true }),
).toSorted((a, b) => Number(a.order) - Number(b.order));

export const about = getEntries<About>(
  import.meta.glob('/public/content/about/*/index.mdx', { eager: true }),
);
