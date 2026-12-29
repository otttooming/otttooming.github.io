import type { Metadata, Viewport } from 'next';
import { Montserrat } from 'next/font/google';
import { PropsWithChildren } from 'react';
import { restoreThemeScript } from '../components/DarkMode/theme';
import Footer from '../components/Footer/Footer';
import Header from '../components/Header';
import { SITE_NAME, SITE_URL } from '../constants/site';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  openGraph: { type: 'website', siteName: SITE_NAME },
  twitter: { card: 'summary', creator: '@OttTooming' },
};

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
        <script dangerouslySetInnerHTML={{ __html: restoreThemeScript }} />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
