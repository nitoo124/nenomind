import { Blocks, MessageSquareText, SlidersHorizontal } from 'lucide-react';

const reasons = [
  {
    icon: SlidersHorizontal,
    title: 'Solutions shaped around you',
    description:
      'Start with your requirements, audience, and existing process—not a one-size-fits-all package.',
  },
  {
    icon: Blocks,
    title: 'Technical and creative in one place',
    description:
      'Bring automation, web, visual design, and search expertise together when your project calls for it.',
  },
  {
    icon: MessageSquareText,
    title: 'A clear path through the work',
    description:
      'Move from discovery and planning to implementation with the project goal in view.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="why-section section-pad scroll-reveal relative isolate overflow-hidden bg-[#071B3A] text-white">
      <div className="why-grid pointer-events-none absolute inset-0" />
      <div className="why-halo pointer-events-none absolute" />
      <div className="section-inner relative grid gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-20">
        <div className="why-visual relative flex min-h-[330px] items-center justify-center sm:min-h-[390px]">
          <span className="why-orbit why-orbit-one absolute" />
          <span className="why-orbit why-orbit-two absolute" />
          <span className="why-orbit why-orbit-three absolute" />
          <span className="why-node why-node-one absolute" />
          <span className="why-node why-node-two absolute" />
          <span className="why-node why-node-three absolute" />
          <div className="why-monogram relative z-10 flex size-40 items-center justify-center rounded-[2rem] border border-white/20 bg-white/[0.06] text-6xl font-semibold tracking-[-0.09em] text-white shadow-[0_24px_85px_rgba(99,91,219,0.2)] backdrop-blur sm:size-48 sm:text-7xl">
            N<span className="text-[#aaa5ff]">.</span>
          </div>
          <span className="why-caption absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap text-[9px] uppercase tracking-[0.25em] text-indigo-100/55">
            People · process · technology
          </span>
        </div>

        <div>
          <p className="eyebrow !text-indigo-200">Why NenoMind</p>
          <h2 className="mt-4 max-w-[600px] text-4xl font-semibold leading-[1.05] tracking-[-0.055em] sm:text-5xl">
            Good technology starts with the right questions.
          </h2>
          <p className="mt-5 max-w-xl leading-7 text-slate-300">
            We bring a considered, practical approach to the technical and
            creative work behind your digital presence.
          </p>

          <div className="mt-9 border-t border-white/15">
            {reasons.map(({ icon: Icon, title, description }, index) => (
              <article
                key={title}
                className="why-reason group grid grid-cols-[40px_1fr_24px] gap-4 border-b border-white/15 py-5"
              >
                <span className="why-reason-icon flex size-10 items-center justify-center rounded-full border border-white/15 text-indigo-200 transition-all duration-300 group-hover:border-indigo-200/50 group-hover:bg-white/[0.08]">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <div>
                  <div className="flex flex-wrap items-baseline gap-x-3">
                    <span className="font-mono text-[10px] tracking-widest text-indigo-200/70">
                      0{index + 1}
                    </span>
                    <h3 className="text-base font-semibold text-white sm:text-lg">
                      {title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-300">
                    {description}
                  </p>
                </div>
                <span className="mt-3 size-1.5 rounded-full bg-indigo-200/30 transition-all duration-300 group-hover:bg-indigo-200 group-hover:shadow-[0_0_12px_rgba(168,162,255,0.8)]" />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
