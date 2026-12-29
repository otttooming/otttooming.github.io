import type { MetadataRoute } from 'next';
import { SITE_URL } from '../constants/site';
import { about, projects } from '../content/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '',
    '/projects',
    '/technologies',
    ...about.map(({ slug }) => `/about/${slug}`),
    ...projects.map(({ slug }) => `/projects/${slug}`),
  ];

  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
