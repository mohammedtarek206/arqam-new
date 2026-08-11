import Link from 'next/link';
import { BRAND } from '@/lib/seo/config';

/** Crawlable internal links for brand & topical authority */
export default function InternalSeoNav() {
  const links = [
    { href: '/', label: 'Arqam Academy Home' },
    { href: '/courses', label: 'Arqam Academy Courses' },
    { href: '/training-courses', label: 'Arqam Academy Trainings' },
    { href: '/jobs', label: 'Arqam Academy Jobs' },
    { href: '/apply', label: 'Apply — Arqam Academy' },
    { href: '/about', label: 'About Arqam Academy' },
    { href: '/contact', label: 'Contact Arqam Academy' },
  ];

  return (
    <nav
      aria-label={`${BRAND.name} site navigation`}
      className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:p-4 focus:bg-background focus:border focus:border-primary rounded-lg"
    >
      <ul className="flex flex-wrap gap-3 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-primary hover:underline">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
