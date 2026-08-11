import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Apply — Arqam Academy Certificate & Programs',
  description:
    'Apply to Arqam Academy programs and certificate tracks. Professional tech education in Egypt.',
  path: '/apply',
});

export default function ApplyLayout({ children }: { children: React.ReactNode }) {
  return children;
}
