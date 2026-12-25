import type { CSSProperties } from "react";

export type RequestStatus = "idle" | "submitting" | "success" | "error";

/** Shared panel shell for the request-access and walkthrough modals */
export const MODAL_PANEL_STYLE: CSSProperties = {
  background: 'linear-gradient(135deg, #042F2E 0%, #0a4a44 100%)',
  borderRadius: 20,
  padding: '32px 24px',
  maxWidth: 480,
  width: '100%',
  maxHeight: '90vh',
  overflowY: 'auto',
  border: '1px solid rgba(255,255,255,0.1)',
  boxShadow: '0 32px 80px rgba(0,0,0,0.5)',
  position: 'relative',
};

/** Shared close (×) button for modal panels */
export const MODAL_CLOSE_STYLE: CSSProperties = {
  position: 'absolute',
  top: 16,
  right: 16,
  background: 'none',
  border: 'none',
  color: 'rgba(255,255,255,0.4)',
  cursor: 'pointer',
  fontSize: 22,
  lineHeight: 1,
};

/** Shared error banner for request forms */
export const FORM_ERROR_STYLE: CSSProperties = {
  color: '#FCA5A5',
  fontSize: 13,
  padding: '10px 14px',
  background: 'rgba(220,38,38,0.15)',
  borderRadius: 8,
  border: '1px solid rgba(220,38,38,0.3)',
};

/** Shared submit button for request forms */
export const submitButtonStyle = (submitting: boolean): CSSProperties => ({
  background: submitting ? 'rgba(13,148,136,0.5)' : '#0D9488',
  color: '#fff',
  border: 'none',
  borderRadius: 10,
  padding: '13px 0',
  fontSize: 15,
  fontWeight: 700,
  cursor: submitting ? 'not-allowed' : 'pointer',
  marginTop: 4,
});

/** Shared input style for request-form fields (issue #74 form primitives) */
export const FORM_FIELD_STYLE: CSSProperties = {
  width: '100%', padding: '10px 14px', borderRadius: 8,
  border: '1px solid rgba(255,255,255,0.15)', background: 'rgba(255,255,255,0.06)',
  color: '#fff', fontSize: 16, outline: 'none', fontFamily: 'inherit',
};

/** Shared label style for request-form fields (issue #74 form primitives) */
export const FORM_LABEL_STYLE: CSSProperties = {
  display: 'block', fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.55)',
  marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.06em',
};
