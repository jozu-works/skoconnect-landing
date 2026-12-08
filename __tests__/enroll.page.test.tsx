import { render } from '@testing-library/react';
import EnrollPage, { metadata } from '@/app/enroll/page';

const md = metadata as import('next').Metadata & {
  robots: { index: boolean; follow: boolean; googleBot: { index: boolean; follow: boolean } };
  openGraph: { images: { url: string }[]; title: string };
  twitter: { card: string };
};

describe('/enroll page metadata', () => {
  it('is indexable: robots index,follow on the /enroll build (noindex→indexable behavioral flip)', () => {
    expect(md.robots).toMatchObject({ index: true, follow: true });
    expect(md.robots.googleBot).toMatchObject({ index: true, follow: true });
  });

  it('keeps the canonical URL and OG/Twitter metadata', () => {
    expect(metadata.alternates?.canonical).toBe('/enroll');
    expect(metadata.title).toMatch(/SkoEnroll/i);
    expect(md.openGraph.images[0].url).toBe('/og-image.png');
    expect(md.twitter.card).toBe('summary_large_image');
  });

  it('uses the approved title and season-aware description copy (Dec 2026 CRO review)', () => {
    expect(metadata.title).toBe('SkoEnroll — School Enrolment, Online | SkoConnect');
    const description = metadata.description ?? '';
    expect(description).toMatch(/branded online applications, verified parent emails/i);
    expect(description).toMatch(/january intake/i);
  });
});

describe('/enroll page render', () => {
  it('renders the SoftwareApplication structured-data script', () => {
    const { container } = render(<EnrollPage />);
    const scripts = Array.from(
      container.querySelectorAll('script[type="application/ld+json"]'),
    );
    expect(scripts).toHaveLength(1);
    const app = JSON.parse(scripts[0].textContent ?? '');
    expect(app['@type']).toBe('SoftwareApplication');
    expect(app.name).toBe('SkoEnroll');
    expect(app.offers.price).toBe('0');
  });
});
