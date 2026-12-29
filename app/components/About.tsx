import { Compass, Layers3, Lightbulb } from 'lucide-react';

const principles = [
  {
    icon: Compass,
    title: 'Start with the real need',
    description:
      'Understand the goal and the current workflow before choosing a technical or creative direction.',
  },
  {
    icon: Layers3,
    title: 'Connect the details',
    description:
      'Bring automation, web experiences, design, and search into a coherent digital presence.',
  },
  {
    icon: Lightbulb,
    title: 'Keep it practical',
    description:
      'Focus on solutions that are clear to use, fit the brief, and make sense for your business.',
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="about-section section-pad scroll-reveal relative isolate overflow-hidden bg-[#F4F6FA]"
    >
      <div className="about-orbit pointer-events-none absolute" />
      <div className="section-inner relative">
        <div className="grid gap-9 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-20">
          <div className="relative">
            <p className="eyebrow">About NenoMind</p>
            <h2 className="section-title mt-4 max-w-[620px]">
              A thoughtful partner for your next digital step.
            </h2>
            <div className="about-wordmark mt-8 flex items-end gap-1.5" aria-hidden="true">
              <span>Neno</span>
              <span className="about-wordmark-accent">Mind</span>
              <span className="mb-1.5 ml-2 size-2 rounded-full bg-[#635BDB]" />
            </div>
          </div>
          <div className="about-intro relative rounded-[1.5rem] border border-white/90 bg-white/80 p-7 shadow-[0_24px_60px_-44px_rgba(7,27,58,0.35)] backdrop-blur sm:p-9 lg:translate-y-8">
            <span className="about-quote-mark absolute right-7 top-3 select-none text-[100px] font-semibold leading-none text-indigo-100">
              “
            </span>
            <p className="section-copy relative z-10 max-w-[590px]">
              NenoMind is a technology and creative services company based in
              Pakistan. We work across AI automation, web development, graphic
              design, and SEO—helping businesses shape digital experiences and
              workflows around their needs.
            </p>
            <p className="relative z-10 mt-4 max-w-[590px] leading-7 text-slate-600">
              Every project starts with understanding what you want to improve,
              then bringing the right mix of technical and creative skills to
              the work.
            </p>
            <div className="about-rail mt-7 h-px w-full" />
          </div>
        </div>

        <div className="about-principles mt-16 grid gap-0 md:mt-24 md:grid-cols-3">
          {principles.map(({ icon: Icon, title, description }, index) => (
            <article
              key={title}
              className="about-principle group relative border-t border-[#071B3A]/15 px-1 py-6 md:border-t-0 md:px-7 md:py-5 md:first:pl-0 md:last:pr-0 md:[&:not(:last-child)]:border-r md:[&:not(:last-child)]:border-[#071B3A]/15"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded-full border border-[#071B3A]/15 text-[#635BDB] transition-all duration-300 group-hover:border-[#635BDB]/50 group-hover:bg-white">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <span className="font-mono text-xs tracking-[0.12em] text-slate-400">
                  0{index + 1}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-[#071B3A]">
                {title}
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-slate-600">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
