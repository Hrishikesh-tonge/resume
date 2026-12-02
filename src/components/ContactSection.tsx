import { useState, type FormEvent, type MouseEvent } from 'react';
import { ArrowDownToLine, ArrowUpRight, Check, Copy } from 'lucide-react';
import {
  RESUME_DOWNLOAD_NAME,
  RESUME_PDF_PATH,
} from '../data/portfolioData';
import {
  validateContactForm,
  type ContactFormValues,
  type ThemeMode,
} from '../utils/portfolioLogic';
import type { ProfileData } from '../utils/portfolioStore';

interface ContactSectionProps {
  profile: ProfileData;
  theme: ThemeMode;
  onSelectTheme: (next: ThemeMode) => void;
  onDownloadResume: () => void;
}

export function ContactSection({
  profile,
  theme,
  onSelectTheme,
  onDownloadResume,
}: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormValues, string>>
  >({});
  const [submittedSender, setSubmittedSender] = useState<string | null>(null);

  async function handleCopy(field: 'email' | 'phone', text: string) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      }
    } catch {
      // Clipboard API may be unavailable in restricted contexts; still confirm selection
    }
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((current) => (current === field ? null : current));
    }, 2200);
  }

  function handleFieldChange(field: keyof ContactFormValues, nextValue: string) {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validation = validateContactForm(values);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmittedSender(values.name.trim());
    setValues({ name: '', email: '', message: '' });
  }

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative max-w-[1220px] mx-auto px-6 sm:px-10 pt-20 sm:pt-28 pb-16 scroll-mt-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-20">
        {/* Direct Contact & External Links */}
        <div className="lg:col-span-6">
          <h2
            id="contact-heading"
            className="font-display text-3xl sm:text-[42px] leading-[1.15] font-normal tracking-[-0.02em] text-[#11151C] dark:text-[#F3F5F8] [text-wrap:balance]"
          >
            Open to conversations on data platforms, audit analytics, and applied AI.
          </h2>

          <p className="mt-5 text-[15px] leading-relaxed text-[#525B6B] dark:text-[#9AA5B8] max-w-md">
            Based in {profile.location}. Reach out directly by email, phone, or download the original LaTeX resume.
          </p>

          <div className="mt-10 divide-y divide-[#11151C]/[0.10] dark:divide-[#F3F5F8]/[0.11] border-t border-b border-[#11151C]/[0.10] dark:border-[#F3F5F8]/[0.11]">
            <div className="py-4 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <span className="block text-[12px] text-[#6E7787] dark:text-[#8E99AD]">
                  Email
                </span>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-[15px] font-medium text-[#11151C] dark:text-[#F3F5F8] hover:text-[#1E40AF] dark:hover:text-[#7DA8E8] transition-colors truncate block"
                >
                  {profile.email}
                </a>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('email', profile.email)}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-[13px] font-medium text-[#525B6B] hover:text-[#1E40AF] dark:text-[#9AA5B8] dark:hover:text-[#7DA8E8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] dark:focus-visible:ring-[#7DA8E8] rounded-sm"
              >
                {copiedField === 'email' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#1E40AF] dark:text-[#7DA8E8]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="py-4 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <span className="block text-[12px] text-[#6E7787] dark:text-[#8E99AD]">
                  Phone
                </span>
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                  className="font-mono-tabular text-[15px] font-medium text-[#11151C] dark:text-[#F3F5F8] hover:text-[#1E40AF] dark:hover:text-[#7DA8E8] transition-colors"
                >
                  {profile.phone}
                </a>
              </div>
              <button
                type="button"
                onClick={() => handleCopy('phone', profile.phone)}
                aria-label="Copy phone number"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-[13px] font-medium text-[#525B6B] hover:text-[#1E40AF] dark:text-[#9AA5B8] dark:hover:text-[#7DA8E8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] dark:focus-visible:ring-[#7DA8E8] rounded-sm"
              >
                {copiedField === 'phone' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#1E40AF] dark:text-[#7DA8E8]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-[14px] font-medium">
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#11151C] dark:text-[#F3F5F8] hover:text-[#1E40AF] dark:hover:text-[#7DA8E8] transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={profile.hackerrankUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#11151C] dark:text-[#F3F5F8] hover:text-[#1E40AF] dark:hover:text-[#7DA8E8] transition-colors"
            >
              <span>HackerRank</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={RESUME_PDF_PATH}
              download={RESUME_DOWNLOAD_NAME}
              onClick={(event: MouseEvent<HTMLAnchorElement>) => {
                event.preventDefault();
                onDownloadResume();
              }}
              className="inline-flex items-center gap-1.5 text-[#1E40AF] dark:text-[#7DA8E8] hover:underline underline-offset-4"
            >
              <span>Download Resume PDF</span>
              <ArrowDownToLine className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Borderless Editorial Note Composer */}
        <div className="lg:col-span-6 lg:pt-2">
          {submittedSender ? (
            <div
              role="status"
              className="py-10 border-t border-b border-[#11151C]/[0.12] dark:border-[#F3F5F8]/[0.14]"
            >
              <p className="font-display text-2xl text-[#11151C] dark:text-[#F3F5F8]">
                Thank you, {submittedSender}.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-[#525B6B] dark:text-[#9AA5B8]">
                Your note has been recorded. For immediate follow-up, you can also email{' '}
                <a
                  href={`mailto:${profile.email}`}
                  className="text-[#1E40AF] dark:text-[#7DA8E8] underline underline-offset-4"
                >
                  {profile.email}
                </a>
                .
              </p>
              <button
                type="button"
                onClick={() => setSubmittedSender(null)}
                className="mt-6 px-4 py-2 text-[13px] font-medium rounded-full border border-[#11151C]/20 dark:border-[#F3F5F8]/24 text-[#11151C] dark:text-[#F3F5F8] hover:border-[#1E40AF] hover:text-[#1E40AF] dark:hover:border-[#7DA8E8] dark:hover:text-[#7DA8E8] transition-colors"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-7">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[13px] font-medium text-[#525B6B] dark:text-[#9AA5B8]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={values.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  placeholder="Your name"
                  className="mt-2 w-full bg-transparent border-0 border-b border-[#11151C]/20 dark:border-[#F3F5F8]/22 py-2.5 text-[15px] text-[#11151C] dark:text-[#F3F5F8] placeholder:text-[#6E7787]/65 dark:placeholder:text-[#788396]/70 focus:outline-none focus:border-[#1E40AF] dark:focus:border-[#7DA8E8] transition-colors"
                />
                {errors.name && (
                  <p
                    id="contact-name-error"
                    className="mt-2 text-[13px] text-[#B91C1C] dark:text-[#FCA5A5]"
                  >
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[13px] font-medium text-[#525B6B] dark:text-[#9AA5B8]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={values.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  placeholder="you@company.com"
                  className="mt-2 w-full bg-transparent border-0 border-b border-[#11151C]/20 dark:border-[#F3F5F8]/22 py-2.5 text-[15px] text-[#11151C] dark:text-[#F3F5F8] placeholder:text-[#6E7787]/65 dark:placeholder:text-[#788396]/70 focus:outline-none focus:border-[#1E40AF] dark:focus:border-[#7DA8E8] transition-colors"
                />
                {errors.email && (
                  <p
                    id="contact-email-error"
                    className="mt-2 text-[13px] text-[#B91C1C] dark:text-[#FCA5A5]"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[13px] font-medium text-[#525B6B] dark:text-[#9AA5B8]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Share a brief overview of your project or role..."
                  className="mt-2 w-full bg-transparent border-0 border-b border-[#11151C]/20 dark:border-[#F3F5F8]/22 py-2.5 text-[15px] text-[#11151C] dark:text-[#F3F5F8] placeholder:text-[#6E7787]/65 dark:placeholder:text-[#788396]/70 focus:outline-none focus:border-[#1E40AF] dark:focus:border-[#7DA8E8] transition-colors resize-none"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-2 text-[13px] text-[#B91C1C] dark:text-[#FCA5A5]"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center px-6 py-3 text-[14px] font-medium rounded-full bg-[#11151C] text-[#F7F8FA] hover:bg-[#1E40AF] dark:bg-[#F3F5F8] dark:text-[#0B0D10] dark:hover:bg-[#7DA8E8] transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E40AF] dark:focus-visible:ring-[#7DA8E8]"
                >
                  Send Message
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Quiet Editorial Footer Strip */}
      <div className="mt-24 pt-8 border-t border-[#11151C]/[0.08] dark:border-[#F3F5F8]/[0.09] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[#6E7787] dark:text-[#8E99AD]">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.location}
        </p>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => onSelectTheme(theme === 'light' ? 'dark' : 'light')}
            className="text-[#525B6B] hover:text-[#11151C] dark:text-[#9AA5B8] dark:hover:text-[#F3F5F8] transition-colors whitespace-nowrap"
          >
            Switch to {theme === 'light' ? 'Obsidian Dark' : 'Alabaster Light'}
          </button>
          <span aria-hidden="true">·</span>
          <a
            href="#top"
            className="text-[#525B6B] hover:text-[#11151C] dark:text-[#9AA5B8] dark:hover:text-[#F3F5F8] transition-colors whitespace-nowrap"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
