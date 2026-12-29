import type { Metadata, Viewport } from 'next';
import { Montserrat } from 'next/font/google';
import type { PropsWithChildren } from 'react';
import { themeScript } from '../components/DarkMode/theme';
import Footer from '../components/Footer/Footer';
import Header from '../components/Header';
import { SITE_NAME, SITE_URL } from '../constants/site';
import portrait from '../images/portrait-ott.jpg';
import { getSharing } from '../utils/getSharing';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  // The address of the page itself, for search engines that find a copy.
  alternates: { canonical: './' },
  ...getSharing(portrait, SITE_NAME, 'summary'),
};

/** The same colors as `--color-page`, for the bars of the browser. */
export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#e8eaee' },
    { media: '(prefers-color-scheme: dark)', color: '#1a2332' },
  ],
};

const montserrat = Montserrat({
  weight: ['400', '600', '700'],
  subsets: ['latin'],
  variable: '--font-montserrat',
});

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    // The script below can add an attribute to this element before React starts.
    <html lang="en" className={montserrat.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Header />
        <div id="content">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
