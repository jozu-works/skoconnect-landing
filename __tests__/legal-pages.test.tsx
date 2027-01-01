import { render, screen } from '@testing-library/react';
import TermsPage, { metadata as termsMetadata } from '@/app/terms/page';
import PrivacyPage, { metadata as privacyMetadata } from '@/app/privacy/page';
import LegalPage from '@/components/LegalPage';

describe('Legal pages', () => {
  it('exports Terms metadata and renders via shared LegalPage shell', () => {
    expect(termsMetadata.title).toContain('Terms of Service');
    expect(termsMetadata.description).toContain('govern your use');

    render(<TermsPage />);
    expect(screen.getByRole('heading', { name: 'Terms of Service' })).toBeInTheDocument();
    expect(screen.getByText(/Last updated: September 2026/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /back to skoconnect\.com/i })).toHaveAttribute('href', '/');
  });

  it('exports Privacy metadata and renders via shared LegalPage shell', () => {
    expect(privacyMetadata.title).toContain('Privacy Policy');
    expect(privacyMetadata.description).toContain('children and families');

    render(<PrivacyPage />);
    expect(screen.getByRole('heading', { name: 'Privacy Policy' })).toBeInTheDocument();
    expect(screen.getByText(/Last updated: November 2026/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /back to skoconnect\.com/i })).toHaveAttribute('href', '/');
  });

  it('renders LegalPage with provided content', () => {
    render(
      <LegalPage title="T" subtitle="S" updated="U">
        <p>Body copy</p>
      </LegalPage>
    );
    expect(screen.getByRole('heading', { name: 'T' })).toBeInTheDocument();
    expect(screen.getByText('S')).toBeInTheDocument();
    expect(screen.getByText('U')).toBeInTheDocument();
    expect(screen.getByText('Body copy')).toBeInTheDocument();
  });
});
