import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import EnrollMarketing from '@/components/EnrollMarketing';

const REQUEST_ACCESS_URL =
  'https://us-central1-school-connect-enterprise.cloudfunctions.net/requestAccess';

describe('EnrollMarketing — CTA / enrolment signup modal', () => {
  beforeEach(() => {
    global.fetch = jest.fn() as unknown as typeof fetch;
  });

  it('renders the approved Dec 2026 CRO copy (H1, sub, single CTA)', () => {
    render(<EnrollMarketing />);
    expect(screen.getByText(/enrolment season without the paper mountain/i)).toBeInTheDocument();
    expect(
      screen.getByText(/branded online applications, verified parent emails, seat approvals/i),
    ).toBeInTheDocument();
    // Single CTA, exact approved label (repeated at page end with same action)
    const ctas = screen.getAllByRole('button', { name: /pilot skoenroll at your school/i });
    expect(ctas.length).toBeGreaterThan(0);
    // No fabricated proof/numbers
    expect(screen.queryByText(/\d+ schools/i)).not.toBeInTheDocument();
    expect(screen.queryByText(/first pilot school confirmed/i)).not.toBeInTheDocument();
  });

  it('renders the pains → answers section', () => {
    render(<EnrollMarketing />);
    expect(screen.getByText(/paper forms lost at the front desk/i)).toBeInTheDocument();
    expect(screen.getByText(/staff retyping applications into a register/i)).toBeInTheDocument();
    expect(screen.getByText(/parents emailing photos of documents/i)).toBeInTheDocument();
    expect(screen.getByText(/no visibility into your admissions pipeline/i)).toBeInTheDocument();
  });

  it('renders the trust markers matching the main landing page', () => {
    render(<EnrollMarketing />);
    expect(screen.getByText(/built on google cloud/i)).toBeInTheDocument();
    expect(screen.getByText(/encrypted in transit and at rest/i)).toBeInTheDocument();
    expect(screen.getAllByText(/verified parent emails/i).length).toBeGreaterThan(0);
  });

  it('shows the footer note', () => {
    render(<EnrollMarketing />);
    expect(screen.getAllByText(/a skoconnect product/i).length).toBeGreaterThan(0);
  });

  it('opens the enrolment signup modal from the CTA and closes on Escape', async () => {
    render(<EnrollMarketing />);
    expect(screen.queryByText('Pilot SkoEnroll at Your School')).not.toBeInTheDocument();

    fireEvent.click(screen.getAllByRole('button', { name: /pilot skoenroll at your school/i })[0]);
    expect(screen.getByText('Pilot SkoEnroll at Your School')).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    await waitFor(() => {
      expect(screen.queryByText('Pilot SkoEnroll at Your School')).not.toBeInTheDocument();
    });
  });

  it('tags the enrolment lead with the SkoEnroll product context', async () => {
    const fetchMock = jest.fn().mockResolvedValueOnce({
      ok: true,
      status: 200,
      json: async () => ({ ok: true }),
    });
    global.fetch = fetchMock as unknown as typeof fetch;

    render(<EnrollMarketing />);
    fireEvent.click(screen.getAllByRole('button', { name: /pilot skoenroll at your school/i })[0]);

    const form = document.querySelector('form') as HTMLFormElement;
    fireEvent.change(form.querySelector('#sc-school-name') as HTMLInputElement, {
      target: { value: 'St. Mary Primary' },
    });
    fireEvent.change(form.querySelector('#sc-contact-name') as HTMLInputElement, {
      target: { value: 'Jane Smith' },
    });
    fireEvent.change(form.querySelector('#sc-contact-email') as HTMLInputElement, {
      target: { value: 'jane@stmary.edu.jm' },
    });

    fireEvent.click(screen.getByRole('button', { name: /request your skoenroll pilot/i }));
    await screen.findByText('Request Submitted!');

    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body.product).toBe('SkoEnroll');
    expect(body.source).toBe('enroll-page');
  });
});
