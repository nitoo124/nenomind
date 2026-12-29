import Image from 'next/image';
import Link from 'next/link';
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';

const services = [
  'AI Automation',
  'Web Development',
  'Graphic Design',
  'SEO',
];

const companyLinks = [
  { name: 'About', href: '#about' },
  { name: 'Approach', href: '#approach' },
  { name: 'Project focus', href: '#portfolio' },
  { name: 'FAQs', href: '#faqs' },
];

export default function Footer() {
  return (
    <footer className="footer-section relative isolate overflow-hidden border-t border-white/10 bg-[#06152f] px-5 text-white sm:px-8">
      <div className="footer-glow pointer-events-none absolute" />
      <div className="footer-topline absolute left-0 right-0 top-0 h-px" />
      <div className="relative mx-auto max-w-[84rem]">
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1fr] lg:gap-12 lg:py-16">
          <div>
            <Link
              href="/"
              aria-label="NenoMind home"
              className="group flex w-fit items-center gap-2.5"
            >
              <span className="relative block size-[52px] overflow-hidden rounded-xl bg-white">
                <Image
                  src="/logo.png"
                  alt="NenoMind logo"
                  fill
                  sizes="52px"
                  className="object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </span>
              <span className="text-[19px] font-semibold tracking-[-0.055em] text-white">
                Neno<span className="font-normal text-[#aaa5ff]">Mind</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-300">
              AI automation, web development, graphic design, and SEO services
              for businesses.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">Services</h2>
            <ul className="mt-4 space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <Link
                    href="#services"
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">Explore</h2>
            <ul className="mt-4 space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white">Contact</h2>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href="mailto:info@nenomind.tech"
                  className="flex items-center gap-2.5 text-sm text-slate-400 transition-colors hover:text-white"
                >
                  <Mail size={15} aria-hidden="true" />
                  info@nenomind.tech
                </a>
              </li>
              <li>
                <a
                  href="tel:+923481874354"
                  className="flex items-center gap-2.5 text-sm text-slate-400 transition-colors hover:text-white"
                >
                  <Phone size={15} aria-hidden="true" />
                  +92 348 1874354
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-slate-400">
                <MapPin size={15} aria-hidden="true" />
                Pakistan
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 py-5 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} NenoMind. All rights reserved.</p>
          <a
            href="#home"
            className="inline-flex items-center gap-2 font-medium text-slate-300 transition-colors hover:text-white"
          >
            Back to top
            <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
