import type { Metadata, Viewport } from 'next';
import { Montserrat } from 'next/font/google';
import { PropsWithChildren } from 'react';
import { restoreThemeScript } from '../components/DarkMode/theme';
import Footer from '../components/Footer/Footer';
import Header from '../components/Header';
import './globals.css';

const TITLE = 'Personal portfolio - Ott';

export const metadata: Metadata = {
  metadataBase: new URL('https://tooming.me'),
  title: { default: TITLE, template: `%s | ${TITLE}` },
  description: 'This is something to collate all my thoughts.',
  openGraph: { type: 'website', siteName: TITLE },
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
        <script
          // biome-ignore lint/security/noDangerouslySetInnerHtml: a constant from our own code
          dangerouslySetInnerHTML={{ __html: restoreThemeScript }}
        />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
