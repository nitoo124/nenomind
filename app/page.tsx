import type { Metadata } from 'next';
import About from './components/About';
import Contact from './components/Contact';
import FAQ from './components/FAQ';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import Process from './components/process';
import Services from './components/Services';
import Technology from './components/Technology';
import WhyChooseUs from './components/WhyChooseUs';

export const metadata: Metadata = {
  title: 'AI Automation, Web Development & SEO in Pakistan',
  description:
    'Explore NenoMind services in AI automation, web development, graphic design, and SEO. Based in Pakistan—tell us what you want to build.',
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'NenoMind',
  url: 'https://nenomind.tech',
  logo: 'https://nenomind.tech/logo.png',
  email: 'info@nenomind.tech',
  telephone: '+92 348 1874354',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'PK',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer inquiries',
    email: 'info@nenomind.tech',
    telephone: '+92 348 1874354',
    areaServed: 'PK',
    availableLanguage: 'English',
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <main id="main-content">
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Process />
        <Portfolio />
        <Technology />
        <FAQ />
        <Contact />
      </main>
    </>
  );
}
