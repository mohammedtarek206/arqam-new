import type { Metadata } from 'next';
import React from 'react';
import { Inter, Cairo } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { LanguageProvider } from '@/lib/LanguageContext';
import { AuthProvider } from '@/lib/AuthContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ToastContainer from '@/components/ToastContainer';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const cairo = Cairo({ subsets: ['arabic'], variable: '--font-cairo' });

export const metadata: Metadata = {
  title: 'Arqam Academy | Professional Training & Courses',
  description:
    'Arqam Academy — أكاديمية متخصصة للتدريب الاحترافي في البرمجة، الذكاء الاصطناعي، الأمن السيبراني، الأعمال، اللغات، التسويق الرقمي، الجرافيك، والتدريب المهني.',
  keywords: [
    'Arqam Academy',
    'أرقام أكاديمي',
    'Arqam Academy Courses',
    'Professional Academy',
    'كورسات برمجة',
    'Cyber Security',
    'AI Courses',
    'React Courses',
    'دورات ذكاء اصطناعي',
    'تحليل البيانات',
    'Full Stack',
    'تعلم البرمجة',
    'كورسات تكنولوجيا',
  ],
  authors: [{ name: 'Arqam Academy' }],
  creator: 'Arqam Academy',
  publisher: 'Arqam Academy',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://arqamacademy.com'),
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
  openGraph: {
    title: 'Arqam Academy | Professional Training & Courses',
    description:
      'Professional Academy for Programming, Cybersecurity, Artificial Intelligence, Business, Languages, Digital Marketing & Graphic Design.',
    url: 'https://arqamacademy.com',
    siteName: 'Arqam Academy',
    images: [
      {
        url: '/logo.png',
        width: 800,
        height: 600,
        alt: 'Arqam Academy Logo',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Arqam Academy | Professional Training & Courses',
    description: 'Professional Academy for Programming, Cybersecurity & AI.',
    images: ['/logo.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'oRVk0XvDsJ1NeD_GU6zfg4O5q-YyQ9px4P5mwujrPzE',
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: 'Arqam Academy',
  slogan: 'Professional Academy for Programming, Cybersecurity & AI',
  description:
    'Professional Academy for Programming, Cybersecurity, Artificial Intelligence, Business, Languages, Digital Marketing, Graphic Design & Professional Training.',
  url: 'https://arqamacademy.com',
  logo: 'https://arqamacademy.com/logo.png',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+201010710656',
    contactType: 'customer service',
    email: 'contact@arqamacademy.com',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" suppressHydrationWarning>
      <body className={`${inter.className} overflow-x-hidden`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <ThemeProvider>
          <LanguageProvider>
            <AuthProvider>
              <Navbar />
              <main className="min-h-screen pt-16 lg:pt-20">
                {children}
              </main>
              <Footer />
              <ToastContainer />
            </AuthProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
