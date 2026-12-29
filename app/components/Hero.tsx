'use client';

import Link from 'next/link';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  Bot,
  Check,
  CircleDashed,
  Workflow,
} from 'lucide-react';

const highlights = ['AI automation', 'Web development', 'Design & SEO'];

const entrance: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="hero-stage relative isolate overflow-hidden px-5 pb-16 pt-16 text-white sm:px-8 sm:pb-20 sm:pt-20 lg:min-h-[690px] lg:pb-24 lg:pt-24"
    >
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-50" />
      <div className="hero-glow hero-glow-one pointer-events-none absolute" />
      <div className="hero-glow hero-glow-two pointer-events-none absolute" />
      <div className="hero-orbit hero-orbit-a pointer-events-none absolute" />
      <div className="hero-orbit hero-orbit-b pointer-events-none absolute" />

      <div className="section-inner relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-5">
        <div className="relative z-10 max-w-[680px]">
          <motion.div
            variants={entrance}
            initial={reduceMotion ? false : 'hidden'}
            animate="visible"
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 text-[11px] font-semibold tracking-wide text-indigo-100 shadow-[0_0_30px_rgba(99,91,219,0.12)] sm:text-xs"
          >
            <CircleDashed size={14} className="text-[#a8a2ff]" aria-hidden="true" />
            Thoughtful technology for growing businesses
          </motion.div>

          <motion.h1
            variants={entrance}
            initial={reduceMotion ? false : 'hidden'}
            animate="visible"
            transition={{ delay: reduceMotion ? 0 : 0.08 }}
            className="max-w-[760px] text-[3.4rem] font-semibold leading-[0.98] tracking-[-0.065em] sm:text-7xl lg:text-[6.25rem]"
          >
            Make technology
            <br />
            work for your
            <br />
            <span className="hero-title-accent">business.</span>
          </motion.h1>

          <motion.p
            variants={entrance}
            initial={reduceMotion ? false : 'hidden'}
            animate="visible"
            className="mt-7 max-w-[510px] text-base leading-7 text-slate-300 sm:text-lg sm:leading-8"
          >
            NenoMind brings AI automation, web development, graphic design, and
            SEO together to help you build a more capable digital presence.
          </motion.p>

          <motion.div
            variants={entrance}
            initial={reduceMotion ? false : 'hidden'}
            animate="visible"
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Link
              href="#contact"
              className="group inline-flex min-h-13 items-center justify-center gap-2.5 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#071B3A] shadow-[0_10px_34px_rgba(255,255,255,0.13)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-50"
            >
              Discuss your project
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="#services"
              className="inline-flex min-h-13 items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/[0.09]"
            >
              Explore services
              <ArrowDown size={15} aria-hidden="true" />
            </Link>
          </motion.div>

          <motion.ul
            variants={entrance}
            initial={reduceMotion ? false : 'hidden'}
            animate="visible"
            className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs text-slate-300 sm:text-sm"
          >
            {highlights.map((highlight) => (
              <li key={highlight} className="inline-flex items-center gap-2">
                <Check size={14} className="text-[#aaa5ff]" aria-hidden="true" />
                {highlight}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.94, x: 24 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{
            duration: 1,
            delay: reduceMotion ? 0 : 0.16,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="hero-art relative mx-auto flex min-h-[410px] w-full max-w-[570px] items-center justify-center sm:min-h-[500px] lg:-mr-8 lg:min-h-[570px]"
          role="img"
          aria-label="Illustration of an AI-powered business workflow"
        >
          <div className="hero-art-grid absolute inset-0" />
          <div className="hero-sphere absolute" />
          <div className="hero-ring hero-ring-outer absolute" />
          <div className="hero-ring hero-ring-middle absolute" />
          <div className="hero-ring hero-ring-inner absolute" />
          <div className="hero-crosshair hero-crosshair-one absolute" />
          <div className="hero-crosshair hero-crosshair-two absolute" />
          <span className="hero-satellite hero-satellite-one absolute" />
          <span className="hero-satellite hero-satellite-two absolute" />
          <span className="hero-satellite hero-satellite-three absolute" />

          <div className="hero-core relative z-10 flex size-32 items-center justify-center rounded-[2rem] border border-white/20 sm:size-40">
            <div className="hero-core-glow absolute inset-0 rounded-[2rem]" />
            <div className="relative flex size-20 items-center justify-center rounded-[1.4rem] border border-white/20 bg-[#111f4a]/70 text-white shadow-[0_0_70px_rgba(111,101,255,0.3)] sm:size-24">
              <Bot size={42} strokeWidth={1.2} aria-hidden="true" />
            </div>
          </div>

          <div className="hero-float-panel hero-float-top absolute left-0 top-[14%] z-20 w-[196px] rounded-xl border border-white/15 bg-[#0e1d42]/90 p-3.5 shadow-2xl backdrop-blur-xl sm:left-1 sm:w-[215px] sm:p-4">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-lg bg-indigo-400/15 text-indigo-200">
                <Bot size={16} aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-semibold text-white">AI agent</p>
                <p className="mt-0.5 text-[9px] text-slate-400">Workflow active</p>
              </div>
              <span className="ml-auto size-1.5 rounded-full bg-emerald-300 shadow-[0_0_9px_#6ee7b7]" />
            </div>
          </div>

          <div className="hero-float-panel hero-float-right absolute right-0 top-[39%] z-20 w-[204px] rounded-xl border border-white/15 bg-[#0e1d42]/90 p-3.5 shadow-2xl backdrop-blur-xl sm:right-0 sm:w-[225px] sm:p-4">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-lg bg-white/10 text-indigo-100">
                <Workflow size={16} aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-semibold text-white">Connected systems</p>
                <p className="mt-0.5 text-[9px] text-slate-400">CRM · n8n · AI</p>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-1.5">
              <span className="h-1.5 flex-1 rounded-full bg-[#a8a2ff]" />
              <span className="h-1.5 flex-1 rounded-full bg-[#756bea]" />
              <span className="h-1.5 flex-1 rounded-full bg-white/20" />
              <span className="h-1.5 flex-1 rounded-full bg-white/10" />
            </div>
          </div>

          <div className="hero-float-panel hero-float-bottom absolute bottom-[11%] left-[9%] z-20 w-[206px] rounded-xl border border-white/15 bg-[#0e1d42]/90 p-3.5 shadow-2xl backdrop-blur-xl sm:bottom-[12%] sm:left-[14%] sm:w-[228px] sm:p-4">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-medium text-slate-300">New enquiry</p>
              <span className="rounded-full border border-emerald-300/20 bg-emerald-300/10 px-2 py-1 text-[8px] text-emerald-200">
                Ready
              </span>
            </div>
            <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/10">
              <span className="hero-progress block h-full w-2/3 rounded-full bg-gradient-to-r from-indigo-300 to-[#a8a2ff]" />
            </div>
          </div>

          <span className="hero-coordinate absolute right-[11%] top-[11%] hidden text-[9px] tracking-[0.22em] text-indigo-100/55 sm:block">
            24°51&apos; N · 67°00&apos; E
          </span>
          <span className="absolute bottom-[6%] right-[7%] hidden text-[9px] uppercase tracking-[0.2em] text-slate-400 sm:block">
            Intelligence in motion
          </span>
        </motion.div>
      </div>

      <div className="section-inner relative mt-12 flex items-center gap-4 sm:mt-4">
        <span className="h-px flex-1 bg-white/15" />
        <span className="text-[9px] font-medium uppercase tracking-[0.26em] text-slate-400">
          Explore what&apos;s possible
        </span>
        <span className="h-px flex-1 bg-white/15" />
      </div>
    </section>
  );
}
