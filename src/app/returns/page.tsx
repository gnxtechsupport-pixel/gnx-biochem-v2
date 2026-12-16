import type { Metadata } from 'next';
import { PolicyDocumentView } from '@/components/PolicyDocumentView';

export const metadata: Metadata = {
  title: 'Return, Refund & Cancellation Policy | GNX Biochem',
  description: 'Order cancellation, 48-hour damaged/wrong pack replacement guarantee, and prepaid refund timelines at GNX Biochem.',
};

export default function ReturnsPage() {
  return <PolicyDocumentView slug="returns" />;
}
