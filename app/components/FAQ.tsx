import Link from 'next/link';
import { ChevronDown } from 'lucide-react';

const questions = [
  {
    question: 'What services does NenoMind offer?',
    answer:
      'NenoMind offers AI automation, web development, graphic design, and SEO. Specific services include AI agents, lead and CRM automation, business and e-commerce websites, branding, UI/UX design, and technical or local SEO.',
  },
  {
    question: 'Can I ask about more than one service?',
    answer:
      'Yes. Use the contact form to describe your goals and mention the services you are considering. NenoMind can review the request and discuss a suitable direction.',
  },
  {
    question: 'How does a project get started?',
    answer:
      'Start by sharing a little about your business, the challenge, and what you would like to achieve. The next step is to discuss the requirements and possible scope.',
  },
  {
    question: 'Where is NenoMind based?',
    answer:
      'NenoMind is based in Pakistan. Contact the team by email or through the project enquiry form to discuss your requirements.',
  },
  {
    question: 'How can I contact NenoMind?',
    answer:
      'Use the enquiry form below, email info@nenomind.tech, or call +92 348 1874354.',
  },
];

export default function FAQ() {
  return (
    <section
      id="faqs"
      className="faq-section section-pad scroll-reveal relative isolate overflow-hidden bg-[#f4f3ff]"
    >
      <div className="faq-orbit faq-orbit-one pointer-events-none absolute" />
      <div className="faq-orbit faq-orbit-two pointer-events-none absolute" />
      <div className="section-inner relative grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
        <div className="relative">
          <p className="eyebrow">FAQs</p>
          <h2 className="section-title mt-4 max-w-md">A few useful answers.</h2>
          <p className="section-copy mt-4 max-w-md">
            Have another question?{' '}
            <Link
              href="#contact"
              className="font-semibold text-[#071B3A] underline decoration-[#635BDB]/50 underline-offset-4 transition-colors hover:text-[#635BDB]"
            >
              Get in touch
            </Link>
            .
          </p>
          <div className="faq-stamp mt-12 hidden sm:flex" aria-hidden="true">
            <span className="faq-stamp-ring faq-stamp-ring-one" />
            <span className="faq-stamp-ring faq-stamp-ring-two" />
            <span className="faq-stamp-core">
              <span>Q</span>
              <span className="text-[#635BDB]">.</span>
            </span>
          </div>
        </div>

        <div className="faq-list divide-y divide-[#071B3A]/10 border-y border-[#071B3A]/15">
          {questions.map(({ question, answer }, index) => (
            <details key={question} className="faq-item group">
              <summary className="flex cursor-pointer list-none items-center gap-4 py-5 text-left marker:hidden sm:py-6">
                <span className="w-7 shrink-0 font-mono text-[10px] tracking-widest text-[#635BDB]">
                  0{index + 1}
                </span>
                <span className="flex-1 text-[15px] font-semibold tracking-tight text-[#071B3A] sm:text-base">
                  {question}
                </span>
                <span className="faq-chevron flex size-8 shrink-0 items-center justify-center rounded-full border border-[#071B3A]/10 text-[#071B3A] transition-all duration-300 group-hover:border-[#635BDB]/40 group-hover:text-[#635BDB]">
                  <ChevronDown size={16} aria-hidden="true" />
                </span>
              </summary>
              <div className="faq-answer grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 group-open:grid-rows-[1fr]">
                <div className="overflow-hidden">
                  <p className="max-w-2xl pb-5 pl-11 text-sm leading-7 text-slate-600 sm:pb-6">
                    {answer}
                  </p>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
