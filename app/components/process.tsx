import { ArrowRight, Compass, FileText, PencilRuler, Rocket } from 'lucide-react';

const steps = [
  {
    icon: Compass,
    title: 'Discover',
    description:
      'Share the context, the challenge, and what you want the project to achieve.',
  },
  {
    icon: FileText,
    title: 'Plan',
    description:
      'Agree on a direction, the scope of work, and the most suitable approach.',
  },
  {
    icon: PencilRuler,
    title: 'Create',
    description:
      'Design and build the agreed solution, keeping your requirements in focus.',
  },
  {
    icon: Rocket,
    title: 'Refine',
    description:
      'Review the work together and make considered refinements before handover.',
  },
];

export default function Process() {
  return (
    <section
      id="approach"
      className="process-section section-pad scroll-reveal relative isolate overflow-hidden bg-white"
    >
      <div className="process-wash pointer-events-none absolute" />
      <div className="section-inner relative">
        <div className="grid gap-8 md:grid-cols-[0.95fr_1.05fr] md:items-end">
          <div>
            <p className="eyebrow">Our approach</p>
            <h2 className="section-title mt-4">
              A clear process, from first idea to launch.
            </h2>
          </div>
          <p className="section-copy max-w-xl md:justify-self-end">
            Every engagement is different, but a shared understanding keeps the
            work moving in the right direction.
          </p>
        </div>

        <ol className="process-timeline relative mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {steps.map(({ icon: Icon, title, description }, index) => (
            <li key={title} className="process-step relative">
              <div className="process-marker relative z-10 mb-7 flex size-14 items-center justify-center rounded-full border border-[#d6d4f8] bg-white text-[#635BDB] shadow-[0_0_0_8px_rgba(244,246,250,0.8)] transition-all duration-300">
                <Icon size={21} aria-hidden="true" />
              </div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10px] tracking-[0.16em] text-[#635BDB]">
                  STEP 0{index + 1}
                </span>
                {index < steps.length - 1 && (
                  <ArrowRight
                    className="hidden text-slate-300 lg:block"
                    size={15}
                    aria-hidden="true"
                  />
                )}
              </div>
              <h3 className="mt-3 text-xl font-semibold tracking-tight text-[#071B3A]">
                {title}
              </h3>
              <p className="mt-2 max-w-[260px] text-sm leading-6 text-slate-600">
                {description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
