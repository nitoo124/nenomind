'use client';

import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';

interface FormData {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
}

type FormStatus = 'idle' | 'sending' | 'success';

const serviceOptions = [
  'AI Automation',
  'Web Development',
  'Graphic Design',
  'SEO',
];

const initialFormData: FormData = {
  name: '',
  email: '',
  company: '',
  service: '',
  message: '',
};

export default function Contact() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [formStatus, setFormStatus] = useState<FormStatus>('idle');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (formStatus !== 'success') return;

    const timer = window.setTimeout(() => setFormStatus('idle'), 5000);
    return () => window.clearTimeout(timer);
  }, [formStatus]);

  const updateField = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.currentTarget;
    setFormData((current) => ({ ...current, [name]: value }));
    setError(null);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormStatus('sending');
    setError(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(result.error || 'Failed to send message');
      }

      setFormStatus('success');
      setFormData(initialFormData);
    } catch (submissionError) {
      console.error('Contact form error:', submissionError);
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : 'Failed to send message. Please try again.',
      );
      setFormStatus('idle');
    }
  };

  const inputClass =
    'w-full rounded-lg border border-slate-300 bg-white px-4 py-3.5 text-sm text-[#171717] placeholder:text-slate-400 transition-colors focus:border-[#635BDB] focus:outline-none';

  return (
    <section
      id="contact"
      className="contact-section section-pad scroll-reveal relative isolate overflow-hidden bg-[#071B3A] text-white"
    >
      <div className="contact-grid pointer-events-none absolute inset-0" />
      <div className="contact-glow pointer-events-none absolute" />
      <div className="section-inner">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow !text-indigo-200">Get in touch</p>
          <h2 className="section-title mt-4 !text-white">
            Let&apos;s talk about what you&apos;re building.
          </h2>
          <p className="mt-4 text-base leading-7 text-slate-300 sm:text-lg">
            Share a little about your project and the service you have in mind.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14">
          <aside className="contact-aside relative isolate overflow-hidden rounded-[1.4rem] border border-white/10 bg-white/[0.045] p-7 sm:p-9 lg:min-h-[510px]">
            <div className="contact-aside-orbit pointer-events-none absolute" />
            <div className="relative z-10">
              <h3 className="text-xl font-semibold">Contact NenoMind</h3>
              <p className="mt-3 max-w-sm text-sm leading-6 text-slate-300">
              Based in Pakistan. Reach out with your requirements and we&apos;ll
              discuss a suitable next step.
              </p>
            </div>
            <ul className="relative z-10 mt-8 space-y-5">
              <li className="flex items-center gap-3">
                <span className="contact-icon flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.07] text-indigo-200">
                  <Mail size={18} aria-hidden="true" />
                </span>
                <a
                  href="mailto:info@nenomind.tech"
                  className="text-sm text-slate-100 transition-colors hover:text-white"
                >
                  info@nenomind.tech
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="contact-icon flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.07] text-indigo-200">
                  <Phone size={18} aria-hidden="true" />
                </span>
                <a
                  href="tel:+923481874354"
                  className="text-sm text-slate-100 transition-colors hover:text-white"
                >
                  +92 348 1874354
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className="contact-icon flex size-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.07] text-indigo-200">
                  <MapPin size={18} aria-hidden="true" />
                </span>
                <span className="text-sm text-slate-100">Pakistan</span>
              </li>
            </ul>
          </aside>

          <form
            onSubmit={handleSubmit}
            className="contact-form relative rounded-[1.4rem] border border-white bg-white p-6 text-[#171717] shadow-[0_35px_90px_-42px_rgba(0,0,0,0.6)] sm:p-8 lg:p-9"
          >
            <div className="contact-form-accent absolute left-8 right-8 top-0 h-[3px] rounded-b-full bg-gradient-to-r from-[#635BDB] via-[#9c96ff] to-transparent" />
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-medium text-[#171717]"
                >
                  Your name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  minLength={2}
                  value={formData.name}
                  onChange={updateField}
                  className={inputClass}
                  placeholder="Your name"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-medium text-[#171717]"
                >
                  Email address <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={updateField}
                  className={inputClass}
                  placeholder="you@company.com"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-company"
                  className="mb-2 block text-sm font-medium text-[#171717]"
                >
                  Company <span className="font-normal text-slate-400">(optional)</span>
                </label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  autoComplete="organization"
                  value={formData.company}
                  onChange={updateField}
                  className={inputClass}
                  placeholder="Company name"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-service"
                  className="mb-2 block text-sm font-medium text-[#171717]"
                >
                  Service <span aria-hidden="true">*</span>
                </label>
                <select
                  id="contact-service"
                  name="service"
                  required
                  value={formData.service}
                  onChange={updateField}
                  className={`${inputClass} appearance-none`}
                >
                  <option value="">Choose a service</option>
                  {serviceOptions.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-sm font-medium text-[#171717]"
              >
                Tell us about your project <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                required
                minLength={10}
                value={formData.message}
                onChange={updateField}
                className={`${inputClass} resize-y`}
                placeholder="What would you like to work on?"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                <AlertCircle size={17} aria-hidden="true" />
                {error}
              </p>
            )}
            {formStatus === 'success' && (
              <p
                role="status"
                className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800"
              >
                <CheckCircle size={17} aria-hidden="true" />
                Thank you. Your message has been sent.
              </p>
            )}

            <button
              type="submit"
              disabled={formStatus === 'sending'}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#071B3A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#102b53] disabled:cursor-wait disabled:opacity-65 sm:w-auto"
            >
              {formStatus === 'sending' ? (
                <>
                  <Loader2 size={17} className="animate-spin" aria-hidden="true" />
                  Sending
                </>
              ) : formStatus === 'success' ? (
                <>
                  <CheckCircle size={17} aria-hidden="true" />
                  Message sent
                </>
              ) : (
                <>
                  Send enquiry
                  <Send size={16} aria-hidden="true" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
