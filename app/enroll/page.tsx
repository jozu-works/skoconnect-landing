import type { Metadata } from 'next';
import EnrollPageClient from '@/components/EnrollPageClient';

/**
 * /enroll — SkoEnroll marketing page (real page; replaces the old noindex
 * handoff-only route). URLs with ?school=CODE keep the QR/app handoff via
 * EnrollPageClient -> EnrollFallback.
 *
 * SEO/copy per Lexi CRO review approved 2026-12-07 (season-aware: JA intake
 * is Dec–Feb). Fonts: the page now reuses the main landing design system
 * (Outfit + DM Serif Display), already loaded globally in layout.tsx.
 */

export const metadata: Metadata = {
  title: 'SkoEnroll — School Enrolment, Online | SkoConnect',
  description:
    'Enrolment season without the paper mountain. Branded online applications, verified parent emails, seat approvals, and automatic decision letters — your entire admissions process online, live before the January intake.',
  keywords:
    'online student enrolment system Jamaica, school registration software Jamaica, digital enrolment forms school, SkoEnroll, SkoConnect',
  alternates: {
    canonical: '/enroll',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://skoconnect.com/enroll',
    title: 'SkoEnroll — School Enrolment, Online | SkoConnect',
    description:
      'Branded online applications, verified parent emails, seat approvals, and automatic decision letters — your entire admissions process online, live before the January intake.',
    siteName: 'SkoConnect',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'SkoEnroll — school enrolment, online by SkoConnect' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SkoEnroll — School Enrolment, Online | SkoConnect',
    description:
      'Branded online applications, verified parent emails, seat approvals, and automatic decision letters — your entire admissions process online, live before the January intake.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
};

const softwareApplicationSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'SkoEnroll',
  applicationCategory: 'EducationalApplication',
  operatingSystem: 'Web',
  description:
    'School enrolment, online — branded online applications, verified parent emails, seat approvals and automatic decision letters for Jamaican schools.',
  url: 'https://skoconnect.com/enroll',
  image: 'https://skoconnect.com/og-image.png',
  publisher: {
    '@type': 'Organization',
    name: 'SkoConnect',
    url: 'https://skoconnect.com',
  },
  offers: {
    '@type': 'Offer',
    name: 'Free pilot — one full intake cycle',
    price: '0',
    priceCurrency: 'USD',
    description:
      'Free pilot for participating schools: full enrolment functionality for one intake cycle. Pricing shared before the pilot ends; no credit card required, no automatic charge.',
  },
};

export default function EnrollPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApplicationSchema) }}
      />
      <EnrollPageClient />
    </>
  );
}
