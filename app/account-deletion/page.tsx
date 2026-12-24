import type { Metadata } from 'next';
import DeletionPage from '@/components/DeletionPage';

export const metadata: Metadata = {
  title: 'Delete Your Account | SkoConnect',
  description: 'Request permanent deletion of your SkoConnect account and all associated data.',
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function AccountDeletionPage() {
  return (
    <DeletionPage
      type="account"
      heading="Delete Your Account"
      description="This will permanently delete your SkoConnect account, including all associated data such as your profile, messages, and activity history. This action cannot be undone."
      confirmLabel="I confirm I want to permanently delete my SkoConnect account and all associated data."
      successTimeline="Your request has been received. We will respond within 30 days as required by the Jamaica Data Protection Act; our internal target is to complete deletion within 14 business days of approval."
    />
  );
}
