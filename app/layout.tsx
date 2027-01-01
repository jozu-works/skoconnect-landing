import type { Metadata } from 'next';
import './globals.css';
import StructuredData from '@/components/StructuredData';
import GoogleAnalytics from '@/components/GoogleAnalytics';

export const metadata: Metadata = {
  title: 'School Communication for Jamaican Schools | SkoConnect',
  description: 'Send official notices in 30 seconds with read visibility, plus two-way teacher messaging, digital forms and emergency broadcasts. Start a free pilot — no credit card.',
  keywords: 'school communication, parent engagement, emergency alerts, digital forms, school management system, Jamaica, Caribbean, AI document processing, Gemini',
  authors: [{ name: 'SkoConnect' }],
  creator: 'SkoConnect',
  publisher: 'SkoConnect',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://skoconnect.com'),
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://skoconnect.com',
    title: 'School Communication for Jamaican Schools | SkoConnect',
    description: 'Official notices in 30 seconds with read visibility, two-way teacher messaging, digital forms and emergency broadcasts — built for Jamaican schools.',
    siteName: 'SkoConnect',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'SkoConnect — accountable school communication' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'School Communication for Jamaican Schools | SkoConnect',
    description: 'Official notices in 30 seconds with read visibility, two-way teacher messaging, digital forms and emergency broadcasts — built for Jamaican schools.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href="/fonts/outfit.woff2" />
        <link rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href="/fonts/dm-serif-display-400.woff2" />
        {/* Webfonts self-hosted from /fonts (issue #72) — @font-face rules in globals.css */}
        <StructuredData />
        <GoogleAnalytics />
      </head>
      <body className="font-body antialiased">
        {children}
      </body>
    </html>
  );
}