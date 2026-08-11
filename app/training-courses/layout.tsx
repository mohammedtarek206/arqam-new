import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = createPageMetadata({
  title: 'Arqam Academy Trainings & Workshops',
  description:
    'Arqam Academy professional trainings and workshops in programming, AI, cyber security, graphic design and networks — Assiut, Egypt.',
  path: '/training-courses',
  keywords: ['Arqam Academy', 'تدريبات برمجة', 'ورش عمل', 'Arqam Academy trainings'],
});

export default function TrainingsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
