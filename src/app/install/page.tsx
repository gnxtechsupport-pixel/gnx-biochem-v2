import type { Metadata } from 'next';
import { InstallWizardClient } from '@/components/InstallWizardClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'One-Click Installer — GNX Biochem',
  robots: { index: false, follow: false, nocache: true },
};

export default function InstallPage() {
  return <InstallWizardClient />;
}
