import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Arqam Academy Jobs & Careers',
  description:
    'Join Arqam Academy team. Explore jobs and career opportunities at Arqam Academy — technology education in Egypt.',
  path: '/jobs',
  keywords: ['Arqam Academy jobs', 'وظائف Arqam Academy', 'Arqam Academy careers'],
});

export default function JobsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
