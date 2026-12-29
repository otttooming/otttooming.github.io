import type { Metadata } from 'next';
import { SITE_NAME } from '../constants/site';

interface Picture {
  src: string;
  width: number;
  height: number;
}

const WIDTH = 1200;

/** The address of a smaller copy, as some services refuse large pictures. */
export const getPreviewUrl = (src: string) =>
  `/_next/image?url=${encodeURIComponent(src)}&w=${WIDTH}&q=75`;

/** What a link to a page shows in chats and on social media. */
export const getSharing = (
  { src, width, height }: Picture,
  alt: string,
  card: 'summary' | 'summary_large_image',
): Pick<Metadata, 'openGraph' | 'twitter'> => {
  // Pictures are only ever made smaller.
  const scale = Math.min(1, WIDTH / width);

  return {
    openGraph: {
      type: 'website',
      siteName: SITE_NAME,
      url: './',
      images: {
        url: getPreviewUrl(src),
        width: Math.round(width * scale),
        height: Math.round(height * scale),
        alt,
      },
    },
    twitter: { card, creator: '@OttTooming' },
  };
};
