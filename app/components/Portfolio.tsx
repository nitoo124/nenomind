import Link from 'next/link';
import { ArrowUpRight, Bot, Globe2, Search } from 'lucide-react';

const projectTypes = [
  {
    icon: Bot,
    category: 'AI automation',
    title: 'Connected business workflows',
    description:
      'Bring AI agents, lead generation, CRM, and repeatable tasks into a more connected workflow.',
    style: 'workflow',
  },
  {
    icon: Globe2,
    category: 'Web development',
    title: 'Useful digital experiences',
    description:
      'Create a business website, e-commerce experience, landing page, or custom web application.',
    style: 'browser',
  },
  {
    icon: Search,
    category: 'Design & SEO',
    title: 'A clearer digital presence',
    description:
      'Align visual identity, user experience, and search optimization around your business.',
    style: 'search',
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="portfolio-section section-pad scroll-reveal bg-[#F4F6FA]">
      <div className="section-inner">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-[700px]">
            <p className="eyebrow">Project focus</p>
            <h2 className="section-title mt-4">
              Work shaped around real business needs.
            </h2>
          </div>
          <p className="max-w-md pb-1 leading-7 text-slate-600">
            Explore the kinds of projects covered by NenoMind&apos;s services.
            These are areas of focus, not client case studies.
          </p>
        </div>

        <div className="portfolio-grid mt-11 grid gap-4 md:grid-cols-12 md:auto-rows-[230px]">
          {projectTypes.map(({ icon: Icon, category, title, description, style }, index) => (
            <article
              key={title}
              className={`portfolio-tile portfolio-tile-${style} group relative isolate min-h-[330px] overflow-hidden rounded-[1.4rem] border border-[#dfe4ec] bg-white p-6 sm:p-8 ${
                index === 0
                  ? 'md:col-span-7 md:row-span-2'
                  : index === 1
                    ? 'md:col-span-5'
                    : 'md:col-span-5'
              }`}
            >
              <div className="portfolio-art absolute" aria-hidden="true">
                {style === 'workflow' && (
                  <div className="portfolio-node-map">
                    <span className="portfolio-node portfolio-node-primary">
                      <Icon size={18} />
                    </span>
                    <span className="portfolio-map-line portfolio-map-line-a" />
                    <span className="portfolio-map-line portfolio-map-line-b" />
                    <span className="portfolio-map-line portfolio-map-line-c" />
                    <span className="portfolio-node portfolio-node-small portfolio-node-one" />
                    <span className="portfolio-node portfolio-node-small portfolio-node-two" />
                    <span className="portfolio-node portfolio-node-small portfolio-node-three" />
                    <span className="portfolio-node portfolio-node-small portfolio-node-four" />
                  </div>
                )}
                {style === 'browser' && (
                  <div className="portfolio-window">
                    <div className="portfolio-window-bar">
                      <i />
                      <i />
                      <i />
                    </div>
                    <div className="portfolio-window-body">
                      <span />
                      <span />
                      <span />
                      <div />
                    </div>
                  </div>
                )}
                {style === 'search' && (
                  <div className="portfolio-search-art">
                    <span className="portfolio-search-ring">
                      <Search size={26} />
                    </span>
                    <i />
                    <i />
                    <i />
                  </div>
                )}
              </div>

              <div className="relative z-10 flex h-full flex-col">
                <div className="flex items-center justify-between">
                  <span className="portfolio-index font-mono text-[10px] tracking-[0.17em]">
                    0{index + 1} <span className="px-1">/</span> 03
                  </span>
                  <span className="portfolio-icon flex size-10 items-center justify-center rounded-full border border-[#071B3A]/10 bg-white/75 text-[#635BDB] backdrop-blur">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                </div>
                <div className={`mt-auto ${index === 0 ? 'max-w-[65%]' : 'max-w-[78%]'}`}>
                  <p className="portfolio-category text-[10px] font-bold uppercase tracking-[0.16em] text-[#635BDB]">
                    {category}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold leading-tight tracking-[-0.04em] text-[#071B3A] sm:text-2xl">
                    {title}
                  </h3>
                  <p className="mt-2 text-xs leading-5 text-slate-600 sm:text-[13px] sm:leading-6">
                    {description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <Link
          href="#contact"
          className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#071B3A] transition-colors hover:text-[#635BDB]"
        >
          Tell us what you have in mind
          <ArrowUpRight
            size={16}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
}
