import type { Metadata } from 'next';
import { PolicyDocumentView } from '@/components/PolicyDocumentView';

export const metadata: Metadata = {
  title: 'Shipping & Delivery Policy | GNX Biochem',
  description: 'Pan-India shipping timelines, free delivery threshold, courier freight, and Cash on Delivery (COD) policy for GNX Biochem.',
};

export default function ShippingPage() {
  return <PolicyDocumentView slug="shipping" />;
}
