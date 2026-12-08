'use client';

import { useState } from 'react';
import RequestAccessModal from '@/components/RequestAccessModal';

/**
 * SkoEnroll marketing page — /enroll.
 * Copy per Lexi CRO review approved 2026-12-07 (season-aware: JA intake is
 * Dec–Feb). Design system matches the main landing page (dark theme, teal
 * accents, DM Serif Display + Outfit). One CTA: 'Pilot SkoEnroll at your
 * school.' → shared RequestAccessModal ('enroll' variant, product context
 * labelled as enrolment).
 *
 * NOTE: the ?school=CODE QR / app-handoff route is preserved upstream in
 * components/EnrollPageClient.tsx.
 */

const painsAndAnswers = [
  {
    pain: 'Paper forms lost at the front desk',
    answer: 'School-branded online applications. Every submission lands in your admin queue — searchable, sortable, and never lost.',
  },
  {
    pain: 'Staff retyping applications into a register',
    answer: 'Applications arrive as structured digital records. Your office reviews and approves — no retyping.',
  },
  {
    pain: 'Parents emailing photos of documents',
    answer: 'Documents are uploaded securely inside the application itself, tied to the verified parent email.',
  },
  {
    pain: 'No visibility into your admissions pipeline',
    answer: 'A live pipeline from Submitted → Under Review → Approved, with seat approvals and automatic decision letters.',
  },
];

const trustMarkers = [
  'Built on Google Cloud',
  'Encrypted in transit and at rest',
  'Verified parent emails',
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(20,184,166,0.15)', border: '1px solid rgba(20,184,166,0.3)', borderRadius: 100, padding: '7px 16px', fontSize: 13, fontWeight: 500, color: '#99F6E4' }}>
      {children}
    </div>
  );
}

export default function EnrollMarketing() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div style={{ fontFamily: 'Outfit, system-ui, sans-serif', color: '#1C1917', overflowX: 'hidden', background: '#0C0A09' }}>
      {showModal && <RequestAccessModal variant="enroll" onClose={() => setShowModal(false)} />}

      <style>{`
        .ej-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; align-items: stretch; }
        .ej-pain { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1); border-radius: 14px; padding: 24px; }
        .ej-arrow { color: #2DD4BF; font-size: 18px; font-weight: 700; }
        @media (max-width: 768px) {
          .ej-grid { grid-template-columns: 1fr; }
          .ej-arrow { transform: rotate(90deg); display: inline-block; }
        }
      `}</style>

      {/* ── Sub-nav (minimal) ── */}
      <nav style={{ position: 'sticky', top: 0, zIndex: 50, background: 'rgba(12,10,9,0.95)', backdropFilter: 'blur(8px)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px', height: 72, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <a href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
            <span style={{ color: '#fff', fontWeight: 700, fontSize: 16 }}>SkoConnect</span>
            <span style={{ color: '#99F6E4', fontSize: 13, fontWeight: 600, padding: '3px 10px', borderRadius: 100, background: 'rgba(20,184,166,0.15)', border: '1px solid rgba(20,184,166,0.3)' }}>SkoEnroll</span>
          </a>
          <a href="/" style={{ color: 'rgba(255,255,255,0.65)', fontSize: 14, fontWeight: 500, textDecoration: 'none' }}>← skoconnect.com</a>
        </div>
      </nav>

      <main>
        {/* ── Hero ── */}
        <header style={{ background: 'linear-gradient(145deg, #042F2E 0%, #0a4a44 35%, #0F766E 65%, #115E59 100%)', padding: '96px 24px 88px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: '-15%', left: '55%', width: 420, height: 420, borderRadius: '50%', background: 'rgba(20,184,166,0.12)' }} aria-hidden="true" />
          <div style={{ maxWidth: 820, margin: '0 auto', textAlign: 'center', position: 'relative' }}>
            <Eyebrow>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#2DD4BF', display: 'inline-block' }} aria-hidden="true" />
              SkoEnroll · A SkoConnect product
            </Eyebrow>
            <h1 style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 'clamp(2.4rem,5vw,3.8rem)', lineHeight: 1.1, letterSpacing: '-0.025em', color: '#fff', margin: '28px 0 20px', fontWeight: 400 }}>
              Enrolment season without the paper mountain.
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 18, lineHeight: 1.65, maxWidth: 640, margin: '0 auto 40px' }}>
              Branded online applications, verified parent emails, seat approvals, and automatic decision letters — your entire admissions process online, live before the January intake.
            </p>
            {/* Single CTA — enrolment pilot signup (same flow as the landing page) */}
            <button onClick={() => setShowModal(true)} className="btn-teal" style={{ display: 'inline-block', padding: '15px 32px', borderRadius: 12, fontSize: 16, fontWeight: 600, color: '#fff', background: '#0D9488', border: 'none', cursor: 'pointer', boxShadow: '0 4px 32px rgba(20,184,166,0.4)' }}>
              Pilot SkoEnroll at your school.
            </button>
            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13, marginTop: 16 }}>
              No credit card. Live in one day.
            </p>
          </div>
        </header>

        {/* ── Paper pains → SkoEnroll answers ── */}
        <section style={{ padding: '88px 24px', background: '#0C0A09' }}>
          <div style={{ maxWidth: 1000, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: 56 }}>
              <Eyebrow>The paper mountain</Eyebrow>
              <h2 style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 'clamp(1.9rem,3.5vw,2.8rem)', lineHeight: 1.2, letterSpacing: '-0.02em', color: '#fff', marginTop: 20, marginBottom: 0, fontWeight: 400 }}>
                Every step your admissions office still does on paper, SkoEnroll does online.
              </h2>
            </div>
            <div className="ej-grid">
              {painsAndAnswers.map(item => (
                <div key={item.pain} className="ej-pain">
                  <p style={{ fontSize: 15, fontWeight: 600, color: 'rgba(255,255,255,0.85)', lineHeight: 1.5, marginBottom: 12 }}>
                    <span className="ej-arrow" aria-hidden="true">✕</span>{' '}{item.pain}
                  </p>
                  <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', lineHeight: 1.65 }}>
                    <span className="ej-arrow" aria-hidden="true">→</span>{' '}{item.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Trust markers (matching the main landing page) ── */}
        <section style={{ padding: '56px 24px', background: '#0C0A09', borderTop: '1px solid rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', flexWrap: 'wrap', gap: 20, justifyContent: 'center' }}>
            {trustMarkers.map(marker => (
              <span key={marker} style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,0.55)', fontSize: 14, fontWeight: 500 }}>
                <span style={{ color: '#2DD4BF' }} aria-hidden="true">✓</span>{marker}
              </span>
            ))}
          </div>
        </section>

        {/* ── Closing CTA — same single CTA, same flow ── */}
        <section style={{ background: 'linear-gradient(145deg, #042F2E 0%, #0F766E 100%)', padding: '96px 24px', textAlign: 'center' }}>
          <div style={{ maxWidth: 640, margin: '0 auto' }}>
            <h2 style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 'clamp(1.9rem,3.5vw,2.8rem)', color: '#fff', letterSpacing: '-0.02em', marginBottom: 24, fontWeight: 400 }}>
              Ready before the January intake?
            </h2>
            <button onClick={() => setShowModal(true)} className="btn-teal" style={{ display: 'inline-block', padding: '15px 32px', borderRadius: 12, fontSize: 16, fontWeight: 600, color: '#fff', background: '#0D9488', border: 'none', cursor: 'pointer', boxShadow: '0 4px 32px rgba(20,184,166,0.4)' }}>
              Pilot SkoEnroll at your school.
            </button>
            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 13, marginTop: 16 }}>
              No credit card. Live in one day.
            </p>
          </div>
        </section>
      </main>

      <footer style={{ background: '#0C0A09', padding: '40px 24px', textAlign: 'center' }}>
        <p style={{ color: '#A8A29E', fontSize: 13, marginBottom: 8 }}>
          SkoEnroll — a SkoConnect product.
        </p>
        <p style={{ color: '#78716C', fontSize: 13 }}>
          <a href="/" style={{ color: '#A8A29E', textDecoration: 'underline' }}>skoconnect.com</a>
          {' · '}
          <a href="mailto:support@skoconnect.com" style={{ color: '#A8A29E', textDecoration: 'underline' }}>support@skoconnect.com</a>
        </p>
        <p style={{ color: '#57534E', fontSize: 12, marginTop: 12 }}>© 2026 SkoConnect. All rights reserved.</p>
      </footer>
    </div>
  );
}
