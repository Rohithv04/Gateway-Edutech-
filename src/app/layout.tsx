import type { Metadata } from 'next';
import { Manrope, Inter } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SkipLink } from '@/components/layout/SkipLink';
import { StructuredData } from '@/components/seo/StructuredData';

const manrope = Manrope({
  variable: '--font-manrope',
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  display: 'swap',
});

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://gatewayedutechsea.com'),
  title: {
    default: 'Study Abroad Consultancy in Singapore | Gateway Edutech',
    template: '%s | Gateway Edutech SEA',
  },
  description:
    'Explore courses, destinations and study abroad services with Gateway Edutech SEA, a Singapore-based international education consultancy for students and agents.',
  keywords: [
    'study abroad consultancy Singapore',
    'overseas education consultant Singapore',
    'international education guidance',
    'study abroad counselling',
    'NUS SCALE youth programmes Singapore',
  ],
  authors: [{ name: 'Gateway Edutech SEA' }],
  creator: 'Gateway Edutech SEA',
  publisher: 'Gateway Edutech SEA',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'Study Abroad Consultancy in Singapore | Gateway Edutech SEA',
    description:
      'Explore courses, destinations and study abroad services with Gateway Edutech SEA, a Singapore-based international education consultancy.',
    url: 'https://gatewayedutechsea.com',
    siteName: 'Gateway Edutech SEA',
    locale: 'en_SG',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Study Abroad Consultancy in Singapore | Gateway Edutech SEA',
    description:
      'Explore courses, destinations and study abroad services with Gateway Edutech SEA, a Singapore-based international education consultancy.',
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable}`}>
      <body className="antialiased flex flex-col min-h-screen">
        <StructuredData type="Organization" />
        <SkipLink />
        <Header />
        <main id="main-content" className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
