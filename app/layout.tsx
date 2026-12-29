import type { Metadata } from 'next';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import './globals.css';

const siteUrl = 'https://nenomind.tech';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'AI & Web Solutions in Pakistan | NenoMind',
    template: '%s | NenoMind',
  },
  description:
    'NenoMind helps businesses build a stronger digital presence with AI automation, web development, graphic design, and SEO services in Pakistan.',
  applicationName: 'NenoMind',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'NenoMind',
    title: 'AI & Web Solutions in Pakistan | NenoMind',
    description:
      'AI automation, web development, graphic design, and SEO services for businesses.',
    images: [
      {
        url: '/logo.png',
        width: 650,
        height: 650,
        alt: 'NenoMind logo',
      },
    ],
    locale: 'en_PK',
  },
  twitter: {
    card: 'summary',
    title: 'AI & Web Solutions in Pakistan | NenoMind',
    description:
      'AI automation, web development, graphic design, and SEO services for businesses.',
    images: ['/logo.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
