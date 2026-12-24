import type { ReactNode } from "react";

interface LegalPageProps {
  /** Document title shown in the hero header */
  readonly title: string;
  /** Subtitle paragraph shown beneath the title */
  readonly subtitle: string;
  /** Last-updated line shown beneath the subtitle */
  readonly updated: string;
  /** Page-specific prose content rendered inside the legal body */
  readonly children: ReactNode;
}

/**
 * Shared layout for the legal pages (Terms of Service, Privacy Policy).
 * Renders the hero/header, prose container, and footer nav; pages supply
 * only their own prose content.
 */
export default function LegalPage({ title, subtitle, updated, children }: LegalPageProps) {
  return (
    <main className="legal-page">
      <header className="legal-header">
        <span className="legal-badge">Legal</span>
        <h1>{title}</h1>
        <p className="legal-subtitle">{subtitle}</p>
        <p className="legal-updated">{updated}</p>
      </header>
      <article className="legal-body">{children}</article>
      <footer className="legal-footer"><a href="/">← Back to skoconnect.com</a></footer>
    </main>
  );
}
