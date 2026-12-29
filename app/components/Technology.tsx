import {
  Bot,
  Code2,
  Database,
  Network,
  Palette,
  SearchCheck,
} from 'lucide-react';

const capabilities = [
  { icon: Bot, label: 'AI agents' },
  { icon: Network, label: 'n8n automation' },
  { icon: Database, label: 'CRM workflows' },
  { icon: Code2, label: 'Custom web applications' },
  { icon: Palette, label: 'UI/UX & brand design' },
  { icon: SearchCheck, label: 'Technical & local SEO' },
];

export default function Technology() {
  return (
    <section
      id="technology"
      className="technology-section section-pad scroll-reveal relative isolate overflow-hidden bg-[#0b1b3b] text-white"
    >
      <div className="technology-grid pointer-events-none absolute inset-0" />
      <div className="technology-glow pointer-events-none absolute" />
      <div className="section-inner relative grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-20">
        <div>
          <p className="eyebrow !text-indigo-200">Tools & capabilities</p>
          <h2 className="mt-4 text-4xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-5xl">
            The building blocks behind your next solution.
          </h2>
          <p className="mt-5 max-w-lg leading-7 text-slate-300">
            From AI agents and n8n workflows to custom web applications,
            NenoMind&apos;s service areas cover the tools and disciplines listed
            here.
          </p>
        </div>

        <ul className="technology-matrix grid gap-3 sm:grid-cols-2">
          {capabilities.map(({ icon: Icon, label }, index) => (
            <li
              key={label}
              className={`technology-item group relative flex min-h-[94px] items-center gap-4 overflow-hidden rounded-xl border border-white/10 px-4 py-4 transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200/35 hover:bg-white/[0.09] sm:min-h-[112px] sm:px-5 ${
                index === 0 || index === 5
                  ? 'bg-white/[0.085]'
                  : 'bg-white/[0.045]'
              }`}
            >
              <span className="technology-icon relative z-10 flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#071B3A]/65 text-indigo-100 transition-all duration-300 group-hover:border-indigo-100/30 group-hover:bg-indigo-200/10">
                <Icon size={19} aria-hidden="true" />
              </span>
              <span className="relative z-10 text-sm font-medium text-slate-100 sm:text-[15px]">
                {label}
              </span>
              <span className="technology-item-index absolute bottom-3 right-4 font-mono text-[9px] tracking-widest text-white/25">
                0{index + 1}
              </span>
              <span className="technology-item-glint absolute -right-20 -top-20 size-36 rounded-full bg-indigo-300/10 blur-2xl transition-transform duration-500 group-hover:translate-x-[-15px] group-hover:translate-y-[15px]" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
