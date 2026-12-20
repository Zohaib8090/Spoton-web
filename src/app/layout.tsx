
import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/components/app-provider';

const SITE_URL = 'https://spotonmusic.duckdns.org';
const DESCRIPTION =
  'Your personal music streaming companion. Search, play, build playlists and see lyrics.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Spoton',
  applicationName: 'Spoton',
  description: DESCRIPTION,
  alternates: { canonical: '/' },
  icons: {
    icon: [{ url: '/favicon-32.png', type: 'image/png', sizes: '32x32' }],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    siteName: 'Spoton',
    locale: 'en_US',
    url: '/',
    title: 'Spoton',
    description: DESCRIPTION,
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: 'Spoton: your personal music streaming companion',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Spoton',
    description: DESCRIPTION,
    images: ['/og-image.png'],
  },
  verification: {
    google: 'P-OtPbyJ9SQSh8EiNf3kzJWCwkCPDWFXo8VEAYaTPBY',
  },
};

const siteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Spoton',
  url: `${SITE_URL}/`,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="manifest" href="/manifest.json" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        <meta name="theme-color" content="#000000" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
