'use client';

import { useState, useEffect } from 'react';
import { trackFormSubmit, trackConversion } from './GoogleAnalytics';

const FUNCTIONS_URL = 'https://us-central1-school-connect-enterprise.cloudfunctions.net/requestAccess';

export type RequestAccessVariant = 'pilot' | 'demo' | 'enroll';

/**
 * Shared signup/request modal used by the landing page and the /enroll page.
 * pilot/demo markup and behaviour are identical to the original in
 * app/page.tsx; the 'enroll' variant labels the product context as
 * SkoEnroll (enrolment) and tags the lead with product/source fields.
 */
export default function RequestAccessModal({
  onClose,
  variant = 'pilot',
}: {
  onClose: () => void;
  variant?: RequestAccessVariant;
}) {
  const [form, setForm] = useState({ school_name: '', contact_name: '', contact_email: '', phone: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');
    try {
      const res = await fetch(FUNCTIONS_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          variant === 'enroll'
            ? { ...form, product: 'SkoEnroll', source: 'enroll-page' }
            : form,
        ),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Something went wrong. Please try again.');
        setStatus('error');
      } else {
        setStatus('success');
        // [SAGE C1] Success-path-only GA4 lead events (spec §7): every fired
        // event = a captured lead; nothing fires on a failed submit.
        trackFormSubmit(`request_access_${variant}`);
        trackConversion(`request_access_${variant}`);
      }
    } catch {
      setErrorMsg('Network error. Please check your connection and try again.');
      setStatus('error');
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '10px 14px', borderRadius: 8,
    border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.06)',
    color: '#fff', fontSize: 16, outline: 'none', fontFamily: 'inherit',
  };
  const labelStyle: React.CSSProperties = { display: 'block', fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.55)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em' };

  // Modal a11y: Escape closes; backdrop click also closes (presentation role keeps semantics clear)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      role="presentation"
      onClick={onClose}
      style={{ position: 'fixed', inset: 0, background: 'rgba(4,47,46,0.85)', backdropFilter: 'blur(8px)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}
    >
      <div
        role="presentation"
        onClick={e => e.stopPropagation()}
        style={{ background: 'linear-gradient(135deg, #042F2E 0%, #0a4a44 100%)', borderRadius: 20, padding: '32px 24px', maxWidth: 480, width: '100%', maxHeight: '90vh', overflowY: 'auto', border: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 32px 80px rgba(0,0,0,0.5)', position: 'relative' }}
      >
        <button aria-label="Close dialog" className="lp-close-btn" onClick={onClose} style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', cursor: 'pointer', fontSize: 22, lineHeight: 1 }}>×</button>

        {status === 'success' ? (
          <div style={{ textAlign: 'center', padding: '24px 0' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
            <h3 style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 24, color: '#fff', marginBottom: 12 }}>Request Submitted!</h3>
            <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: 15, lineHeight: 1.6, marginBottom: 24 }}>
              We received your request and will be in touch within 24 hours. Check your inbox for a confirmation email.
            </p>
            <button onClick={onClose} style={{ background: '#0D9488', color: '#fff', border: 'none', borderRadius: 10, padding: '12px 28px', fontSize: 15, fontWeight: 600, cursor: 'pointer' }}>Done</button>
          </div>
        ) : (
          <>
            <h3 style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: 24, color: '#fff', marginBottom: 6 }}>
              {variant === 'demo' ? 'Talk to the Founder — 15 min' : variant === 'enroll' ? 'Pilot SkoEnroll at Your School' : "Start Your School's Pilot"}
            </h3>
            {variant === 'demo' ? (
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, marginBottom: 28 }}>A 15-minute call to understand your school, answer implementation questions, and see whether the pilot is a fit. We’ll reply within one business day.</p>
            ) : variant === 'enroll' ? (
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, marginBottom: 28 }}>SkoEnroll — enrolment, online. Free during the pilot program; we&apos;ll set up your branded forms with you. We&apos;ll be in touch within 24 hours.</p>
            ) : (
              <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14, marginBottom: 28 }}>Free during the pilot program — SkoConnect is live in production today. We&apos;ll be in touch within 24 hours.</p>
            )}
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div>
                <label htmlFor="sc-school-name" style={labelStyle}>School Name *</label>
                <input id="sc-school-name" required autoComplete="organization" enterKeyHint="next" style={inputStyle} placeholder="St. Mary's Primary School" value={form.school_name} onChange={e => setForm(f => ({ ...f, school_name: e.target.value }))} />
              </div>
              <div>
                <label htmlFor="sc-contact-name" style={labelStyle}>Your Name *</label>
                <input id="sc-contact-name" required autoComplete="name" enterKeyHint="next" style={inputStyle} placeholder="Principal Jane Smith" value={form.contact_name} onChange={e => setForm(f => ({ ...f, contact_name: e.target.value }))} />
              </div>
              <div>
                <label htmlFor="sc-contact-email" style={labelStyle}>Work Email *</label>
                <input id="sc-contact-email" required type="email" autoComplete="email" inputMode="email" enterKeyHint="next" style={inputStyle} placeholder="principal@school.edu" value={form.contact_email} onChange={e => setForm(f => ({ ...f, contact_email: e.target.value }))} />
              </div>
              <div>
                <label htmlFor="sc-phone" style={labelStyle}>Phone (optional)</label>
                <input id="sc-phone" type="tel" autoComplete="tel" inputMode="tel" enterKeyHint="done" style={inputStyle} placeholder="+1 (555) 000-0000" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
              </div>
              <div>
                <label htmlFor="sc-message" style={labelStyle}>How did you hear about us? (optional)</label>
                <textarea id="sc-message" rows={2} style={{ ...inputStyle, resize: 'vertical' }} placeholder="Word of mouth, social media, etc." value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} />
              </div>
              {status === 'error' && (
                <p style={{ color: '#FCA5A5', fontSize: 13, padding: '10px 14px', background: 'rgba(220,38,38,0.15)', borderRadius: 8, border: '1px solid rgba(220,38,38,0.3)' }}>{errorMsg}</p>
              )}
              <button type="submit" disabled={status === 'submitting'} style={{ background: status === 'submitting' ? 'rgba(13,148,136,0.5)' : '#0D9488', color: '#fff', border: 'none', borderRadius: 10, padding: '13px 0', fontSize: 15, fontWeight: 700, cursor: status === 'submitting' ? 'not-allowed' : 'pointer', marginTop: 4 }}>
                {variant === 'enroll' ? (status === 'submitting' ? 'Submitting…' : 'Request Your SkoEnroll Pilot →') : status === 'submitting' ? 'Submitting…' : 'Start Your Free Pilot →'}
              </button>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.3)', textAlign: 'center' }}>No credit card required. The pilot program is free.</p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
