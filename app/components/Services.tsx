'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Bot,
  Code2,
  Palette,
  Search,
  Workflow,
  UsersRound,
  BarChart3,
  PanelsTopLeft,
  ShoppingCart,
  Target,
  PenTool,
  Smartphone,
  TrendingUp,
} from 'lucide-react';

const services = [
  {
    icon: Bot,
    title: 'AI Automation',
    description:
      'Make repeatable work easier with AI-powered automations designed around your workflows.',
    items: [
      { icon: Workflow, name: 'AI agents & n8n automation' },
      { icon: UsersRound, name: 'Lead generation automation' },
      { icon: BarChart3, name: 'CRM & workflow automation' },
    ],
    style: 'automation',
  },
  {
    icon: Code2,
    title: 'Web Development',
    description:
      'Build a useful, responsive digital experience for your business, product, or customers.',
    items: [
      { icon: PanelsTopLeft, name: 'Business websites & landing pages' },
      { icon: ShoppingCart, name: 'E-commerce websites' },
      { icon: Code2, name: 'Custom web applications' },
    ],
    style: 'web',
  },
  {
    icon: Palette,
    title: 'Graphic Design',
    description:
      'Create a considered visual identity and digital design system for your brand.',
    items: [
      { icon: PenTool, name: 'Logo design & branding' },
      { icon: Smartphone, name: 'Social media designs' },
      { icon: PanelsTopLeft, name: 'UI/UX design' },
    ],
    style: 'design',
  },
  {
    icon: Search,
    title: 'SEO',
    description:
      'Improve how people find and understand your website through practical search optimization.',
    items: [
      { icon: Target, name: 'On-page SEO' },
      { icon: TrendingUp, name: 'Off-page SEO' },
      { icon: Code2, name: 'Technical & local SEO' },
    ],
    style: 'seo',
  },
];

function ServiceArtwork({ type, inverted }: { type: string; inverted: boolean }) {
  if (type === 'automation') {
    return (
      <div className="service-flow" aria-hidden="true">
        <div className="service-flow-node service-flow-main">
          <Bot size={20} />
        </div>
        <span className="service-flow-line service-flow-line-one" />
        <span className="service-flow-line service-flow-line-two" />
        <span className="service-flow-node service-flow-node-a">
          <Workflow size={15} />
        </span>
        <span className="service-flow-node service-flow-node-b">
          <BarChart3 size={15} />
        </span>
        <span className="service-flow-node service-flow-node-c">
          <CheckMark />
        </span>
        <span className="service-flow-dot service-flow-dot-a" />
        <span className="service-flow-dot service-flow-dot-b" />
      </div>
    );
  }

  if (type === 'web') {
    return (
      <div
        className={`service-browser ${inverted ? 'service-browser-dark' : ''}`}
        aria-hidden="true"
      >
        <div className="service-browser-bar">
          <i />
          <i />
          <i />
          <span />
        </div>
        <div className="service-browser-content">
          <div className="service-browser-copy">
            <b />
            <b />
            <span />
            <span />
            <span />
          </div>
          <div className="service-browser-image">
            <span />
          </div>
        </div>
      </div>
    );
  }

  if (type === 'design') {
    return (
      <div className="service-design-art" aria-hidden="true">
        <span className="service-design-shape service-design-shape-one" />
        <span className="service-design-shape service-design-shape-two" />
        <span className="service-design-shape service-design-shape-three" />
        <span className="service-design-line service-design-line-one" />
        <span className="service-design-line service-design-line-two" />
        <span className="service-design-ring" />
      </div>
    );
  }

  return (
    <div className="service-seo-art" aria-hidden="true">
      <span className="service-seo-spark">
        <Search size={20} />
      </span>
      <span className="service-seo-bar service-seo-bar-one" />
      <span className="service-seo-bar service-seo-bar-two" />
      <span className="service-seo-bar service-seo-bar-three" />
      <span className="service-seo-bar service-seo-bar-four" />
      <span className="service-seo-bar service-seo-bar-five" />
      <span className="service-seo-baseline" />
    </div>
  );
}

function CheckMark() {
  return <span className="service-flow-check" />;
}

export default function Services() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="services" className="section-pad scroll-reveal bg-white">
      <div className="section-inner">
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
          <div className="max-w-[700px]">
            <p className="eyebrow">What we do</p>
            <h2 className="section-title mt-4">
              The right expertise for what comes next.
            </h2>
            <p className="section-copy mt-4 max-w-2xl">
              Choose a focused service or bring a few disciplines together
              around the same business goal.
            </p>
          </div>
          <p className="hidden pb-2 text-xs font-semibold uppercase tracking-[0.17em] text-slate-400 md:block">
            04 disciplines <span className="px-2 text-[#635BDB]">/</span> One
            connected vision
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-12 md:auto-rows-[360px]">
          {services.map(
            ({ icon: Icon, title, description, items, style }, index) => {
              const dark = index === 0;
              const layout =
                index === 0
                  ? 'md:col-span-7'
                  : index === 1
                    ? 'md:col-span-5'
                    : index === 2
                      ? 'md:col-span-5'
                      : 'md:col-span-7';

              return (
                <motion.article
                  key={title}
                  initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.65,
                    delay: reduceMotion ? 0 : index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={reduceMotion ? undefined : { y: -5 }}
                  className={`service-tile group relative isolate min-h-[390px] overflow-hidden rounded-[1.35rem] border p-6 transition-shadow duration-300 sm:p-8 md:min-h-0 ${layout} ${
                    dark
                      ? 'service-tile-dark border-[#1b315e] bg-[#071B3A] text-white'
                      : index === 1
                        ? 'service-tile-lilac border-[#e3e0ff] bg-[#f4f3ff] text-[#071B3A]'
                        : index === 2
                          ? 'service-tile-soft border-slate-200 bg-[#F4F6FA] text-[#071B3A]'
                          : 'service-tile-white border-slate-200 bg-white text-[#071B3A]'
                  }`}
                >
                  <div className="service-tile-wash pointer-events-none absolute inset-0" />
                  <div className="relative z-10 flex h-full flex-col">
                    <div className="flex items-center justify-between">
                      <span
                        className={`flex size-12 items-center justify-center rounded-[15px] ${
                          dark
                            ? 'border border-white/15 bg-white/[0.08] text-indigo-100'
                            : 'border border-[#071B3A]/[0.06] bg-white/75 text-[#635BDB] shadow-sm'
                        }`}
                      >
                        <Icon size={21} aria-hidden="true" />
                      </span>
                      <span
                        className={`text-[10px] font-semibold tracking-[0.18em] ${
                          dark ? 'text-indigo-200/65' : 'text-slate-400'
                        }`}
                      >
                        0{index + 1}
                      </span>
                    </div>
                    <div className="mt-7 max-w-[490px]">
                      <h3
                        className={`text-[1.7rem] font-semibold tracking-[-0.045em] sm:text-3xl ${
                          dark ? 'text-white' : 'text-[#071B3A]'
                        }`}
                      >
                        {title}
                      </h3>
                      <p
                        className={`mt-2 max-w-[430px] text-sm leading-6 ${
                          dark ? 'text-slate-300' : 'text-slate-600'
                        }`}
                      >
                        {description}
                      </p>
                    </div>
                    <ul
                      className={`relative z-10 mt-auto space-y-2.5 pt-7 ${
                        index < 2 ? 'sm:max-w-[64%]' : ''
                      }`}
                    >
                      {items.map(({ icon: ItemIcon, name }) => (
                        <li
                          key={name}
                          className={`flex items-center gap-2.5 text-[12px] sm:text-[13px] ${
                            dark ? 'text-slate-200' : 'text-slate-600'
                          }`}
                        >
                          <ItemIcon
                            size={14}
                            className={
                              dark ? 'shrink-0 text-indigo-200' : 'shrink-0 text-[#635BDB]'
                            }
                            aria-hidden="true"
                          />
                          {name}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="#contact"
                      className={`absolute bottom-0 right-0 z-20 inline-flex size-11 items-center justify-center rounded-full border transition-all duration-200 group-hover:-translate-y-1 group-hover:translate-x-1 ${
                        dark
                          ? 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                          : 'border-[#071B3A]/10 bg-white/75 text-[#071B3A] hover:border-[#635BDB]/35 hover:text-[#635BDB]'
                      }`}
                      aria-label={`Learn more about ${title}`}
                    >
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </Link>
                    <ServiceArtwork type={style} inverted={dark} />
                  </div>
                </motion.article>
              );
            },
          )}
        </div>
      </div>
    </section>
  );
}
