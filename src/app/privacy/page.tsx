import type { Metadata } from 'next';
import { PolicyDocumentView } from '@/components/PolicyDocumentView';

export const metadata: Metadata = {
  title: 'Privacy Policy | GNX Biochem',
  description: 'Privacy Policy of GNX Agro Biochem Pvt. Ltd. covering data collection, Razorpay payment security, and Grievance Officer contact.',
};

export default function PrivacyPage() {
  return <PolicyDocumentView slug="privacy" />;
}
