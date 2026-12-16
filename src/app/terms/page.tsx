import type { Metadata } from 'next';
import { PolicyDocumentView } from '@/components/PolicyDocumentView';

export const metadata: Metadata = {
  title: 'Terms & Conditions | GNX Biochem',
  description: 'Terms & Conditions for ordering FCO-licensed bio-fertilizers and crop nutrition products from GNX Agro Biochem Pvt. Ltd.',
};

export default function TermsPage() {
  return <PolicyDocumentView slug="terms" />;
}
