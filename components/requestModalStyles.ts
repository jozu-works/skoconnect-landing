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
