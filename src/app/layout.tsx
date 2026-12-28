import { Montserrat } from 'next/font/google';
import { PropsWithChildren } from 'react';
import { restoreThemeScript } from '../components/DarkMode/theme';
import Footer from '../components/Footer/Footer';
import Header from '../components/Header';
import './globals.css';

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
