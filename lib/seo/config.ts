/** Central SEO & brand configuration for Arqam Academy */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://arqamacademic.com';

export const BRAND = {
  name: 'Arqam Academy',
  alternateName: ['Arqam Academy', 'Arqam', 'أرقام أكاديمي'],
  slogan: 'Professional Academy for Programming, Cybersecurity & AI',
  taglineEn:
    'Professional Academy for Programming, Cybersecurity, Artificial Intelligence, Business, Languages, Digital Marketing, Graphic Design & Professional Training.',
  taglineAr:
    'أكاديمية متخصصة للتدريب الاحترافي في البرمجة، الأمن السيبراني، الذكاء الاصطناعي، الأعمال، اللغات، التسويق الرقمي، الجرافيك، والتدريب المهني.',
  email: 'contact@arqamacademic.com',
  phone: '+201008465861',
  address: {
    streetAddress:
      'أرض الحرية خلف سور الجامعة بجوار مستشفى دار العيون',
    addressLocality: 'بني سويف',
    addressRegion: 'بني سويف',
    addressCountry: 'EG',
  },
} as const;

export const DEFAULT_KEYWORDS = [
  'Arqam Academy',
  'أرقام أكاديمي',
  'arqamacademic.com',
  'Arqam Academy Egypt',
  'أكاديمية بني سويف',
  'كورسات برمجة بني سويف',
  'تدريب تكنولوجيا بني سويف',
  'AI Courses Egypt',
  'Cyber Security Egypt',
  'React',
  'Python',
  'ICDL',
  'CCNA',
  'Professional Academy Beni Suef',
];

export const HOME_METADATA = {
  title: 'Arqam Academy | Learn Programming, AI, Cyber Security & Tech Courses',
  description: BRAND.taglineAr,
  h1: 'Arqam Academy | Professional Training & Courses',
  h2: 'أفضل منصة لتعلم البرمجة والذكاء الاصطناعي والأمن السيبراني',
};

export const SOCIAL_LINKS = {
  facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL || '',
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || '',
  tiktok: process.env.NEXT_PUBLIC_TIKTOK_URL || '',
};

export const OG_IMAGE = '/logo.png';
export const LOGO_PATH = '/logo.png';

export function absoluteUrl(path: string = ''): string {
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${p}`;
}

export function socialProfiles(): string[] {
  return Object.values(SOCIAL_LINKS).filter(Boolean);
}
