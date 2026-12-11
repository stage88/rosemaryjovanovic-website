import type { Metadata } from 'next';
import React from 'react';
import { GoogleTagManager } from '@next/third-parties/google';

import '../assets/scss/main.scss';

import Header from '@/components/header';
import { ThemeProvider } from '@/components/theme-provider';
import useSiteMetadata, { siteMetadata } from '@/hooks/useSiteMetadata';

// Runs synchronously during HTML parsing — sets the theme class on <html>
// before any content paints, eliminating the flash of the wrong theme.
const themeInitScript = `(function(){
  var theme;
  try { theme = localStorage.getItem('rj-ui-theme'); } catch {}
  if (theme !== 'dark' && theme !== 'light') {
    theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.classList.add(theme);
})();`;

const site = siteMetadata;

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: site.title,
  description: site.description,
  keywords: [
    'Gold Coast Psychologist',
    'Psychologist Gold Coast',
    'Rosemary Jovanovic',
    'Depression Support Gold Coast',
    'Anxiety Therapy Gold Coast',
    'Stress Management Psychologist',
    'Trauma Counselling Gold Coast',
    'PTSD Recovery Gold Coast',
    'Grief Counselling Gold Coast',
    'Adolescent Psychologist Gold Coast',
    'Youth Mental Health First Aid',
    'YMHFA Instructor Gold Coast',
    'Mental Health Courses Gold Coast',
  ],
  authors: [{ name: site.author, url: site.authorUrl }],
  creator: site.author,
  openGraph: {
    title: site.title,
    description: site.description,
    url: site.siteUrl,
    siteName: 'Rosemary Jovanovic Psychology',
    images: [
      {
        url: site.siteImage,
        width: 680,
        height: 680,
        alt: site.title,
      },
    ],
    locale: 'en_AU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: site.title,
    description: site.description,
    creator: '@rosiejov',
    images: [site.siteImage],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/images/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  alternates: {
    canonical: site.siteUrl,
  },
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { gtmId } = useSiteMetadata();

  return (
    <html suppressHydrationWarning={true} lang='en-AU'>
      <GoogleTagManager gtmId={gtmId} />

      <body id='top'>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <ThemeProvider>
          <Header />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
};

export default Layout;
