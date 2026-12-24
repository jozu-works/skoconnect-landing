import type { Metadata } from 'next';
import DeletionPage from '@/components/DeletionPage';

export const metadata: Metadata = {
  title: 'Request Data Deletion | SkoConnect',
  description: 'Request deletion of your personal data from SkoConnect in compliance with data protection regulations.',
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function DataDeletionPage() {
  return (
    <DeletionPage
      type="data"
      heading="Request Data Deletion"
      description="Request the deletion of your personal data stored by SkoConnect. This includes profile information, activity logs, and any other personally identifiable data we hold."
      confirmLabel="I confirm I want to delete my personal data from SkoConnect."
      successTimeline="Your request has been received. We will respond within 30 days as required by the Jamaica Data Protection Act; our internal target is to complete deletion within 14 business days of approval."
    />
  );
}
