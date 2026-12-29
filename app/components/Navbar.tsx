'use client';

import Image from 'next/image';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Approach', href: '#approach' },
  { name: 'Our work', href: '#portfolio' },
  { name: 'FAQs', href: '#faqs' },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 shadow-[0_4px_24px_rgba(7,27,58,0.035)] backdrop-blur-xl">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-[78px] max-w-[84rem] items-center justify-between px-5 sm:px-8"
      >
        <Link
          href="/"
          aria-label="NenoMind home"
          className="group flex items-center gap-2.5"
          onClick={() => setIsMenuOpen(false)}
        >
          <span className="relative block size-[52px] overflow-hidden rounded-xl bg-white">
            <Image
              src="/logo.png"
              alt="NenoMind logo"
              fill
              loading="eager"
              sizes="52px"
              className="object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </span>
          <span className="text-[19px] font-semibold tracking-[-0.055em] text-[#071B3A]">
            Neno<span className="font-normal text-[#635BDB]">Mind</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative py-2 text-[13px] font-medium text-slate-600 transition-colors after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#635BDB] after:transition-all after:duration-300 hover:text-[#071B3A] hover:after:w-full"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="#contact"
            className="rounded-lg bg-[#071B3A] px-5 py-3 text-[13px] font-semibold text-white shadow-[0_6px_18px_rgba(7,27,58,0.14)] transition-all hover:-translate-y-0.5 hover:bg-[#102b53]"
          >
            Let&apos;s talk
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#071B3A] transition-colors hover:bg-slate-50 md:hidden"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="overflow-hidden border-t border-slate-100 bg-white px-5 md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col pb-6 pt-3">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.035 }}
                >
                  <Link
                    href={link.href}
                    className="block border-b border-slate-100 py-3.5 text-sm font-medium text-slate-700"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <Link
                href="#contact"
                className="mt-5 rounded-lg bg-[#071B3A] px-5 py-3.5 text-center text-sm font-semibold text-white"
                onClick={() => setIsMenuOpen(false)}
              >
                Let&apos;s talk
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
