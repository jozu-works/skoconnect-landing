import { render, screen, fireEvent, within } from '@testing-library/react';
import RequestAccessModal from '@/components/RequestAccessModal';

/**
 * [SAGE C1] AC8 evidence: lead-capture GA4 wiring. The existing env-gated
 * helpers fire form_submit + conversion on the SUCCESS path only (HTTP 200
 * from the requestAccess Cloud Function) — nothing on failed submits.
 */

const variants = ['pilot', 'demo', 'enroll'] as const;

function fillAndSubmit() {
  const form = document.querySelector('form') as HTMLFormElement;
  fireEvent.change(within(form).getByLabelText(/school name/i), {
    target: { value: 'St. Mary Primary' },
  });
  fireEvent.change(within(form).getByLabelText(/your name/i), {
    target: { value: 'Jane Smith' },
  });
  fireEvent.change(within(form).getByLabelText(/work email/i), {
    target: { value: 'jane@stmary.edu.jm' },
  });
  fireEvent.click(
    within(form).getByRole('button', { name: /start your free pilot|request your skoenroll pilot/i }),
  );
}

describe('RequestAccessModal — GA4 lead events (SAGE C1, spec §7 AC8)', () => {
  let fetchMock: jest.Mock;
  let gtag: jest.Mock;

  beforeEach(() => {
    fetchMock = jest.fn();
    global.fetch = fetchMock as unknown as typeof fetch;
    gtag = jest.fn();
    (window as unknown as { gtag?: jest.Mock }).gtag = gtag;
  });

  afterEach(() => {
    delete (window as unknown as { gtag?: unknown }).gtag;
  });

  it.each(variants)('fires form_submit + conversion with request_access_%s on success', async (variant) => {
    fetchMock.mockResolvedValueOnce({ ok: true, status: 200, json: async () => ({ ok: true }) });
    render(<RequestAccessModal onClose={jest.fn()} variant={variant} />);
    fillAndSubmit();

    expect(await screen.findByText('Request Submitted!')).toBeInTheDocument();

    expect(gtag).toHaveBeenCalledWith('event', 'form_submit', {
      event_category: 'form',
      form_type: `request_access_${variant}`,
    });
    expect(gtag).toHaveBeenCalledWith('event', 'conversion', {
      event_category: 'conversion',
      conversion_type: `request_access_${variant}`,
      value: 1,
    });
    expect(gtag).toHaveBeenCalledTimes(2);
  });

  it('fires nothing when the Cloud Function returns a non-OK response', async () => {
    fetchMock.mockResolvedValueOnce({
      ok: false,
      status: 500,
      json: async () => ({ error: 'Backend exploded' }),
    });
    render(<RequestAccessModal onClose={jest.fn()} variant="pilot" />);
    fillAndSubmit();

    expect(await screen.findByText('Backend exploded')).toBeInTheDocument();
    expect(screen.queryByText('Request Submitted!')).not.toBeInTheDocument();
    expect(gtag).not.toHaveBeenCalled();
  });

  it('fires nothing when fetch rejects (network error)', async () => {
    fetchMock.mockRejectedValueOnce(new TypeError('Failed to fetch'));
    render(<RequestAccessModal onClose={jest.fn()} variant="demo" />);
    fillAndSubmit();

    expect(
      await screen.findByText(/network error\. please check your connection/i),
    ).toBeInTheDocument();
    expect(gtag).not.toHaveBeenCalled();
  });
});
