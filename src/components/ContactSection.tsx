import { useState, type MouseEvent } from 'react';
import { ArrowDownToLine, ArrowUpRight, Check, Copy } from 'lucide-react';
import {
  RESUME_DOWNLOAD_NAME,
  RESUME_PDF_PATH,
} from '../data/portfolioData';
import type { ThemeMode } from '../utils/portfolioLogic';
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

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative max-w-[1220px] mx-auto px-6 sm:px-10 pt-20 sm:pt-28 pb-16 scroll-mt-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
        {/* Editorial Intro & External Links */}
        <div className="lg:col-span-7">
          <h2
            id="contact-heading"
            className="font-display text-3xl sm:text-[42px] leading-[1.15] font-normal tracking-[-0.02em] text-[#11151C] dark:text-[#F3F5F8] [text-wrap:balance]"
          >
            Open to conversations on data platforms, audit analytics, and applied AI.
          </h2>

          <p className="mt-5 text-[15px] leading-relaxed text-[#525B6B] dark:text-[#9AA5B8] max-w-md">
            Based in {profile.location}. Reach out directly by email, phone, or download the original LaTeX resume.
          </p>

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

        {/* Direct Email & Phone Channels */}
        <div className="lg:col-span-5">
          <div className="divide-y divide-[#11151C]/[0.10] dark:divide-[#F3F5F8]/[0.11] border-t border-b border-[#11151C]/[0.10] dark:border-[#F3F5F8]/[0.11]">
            <div className="py-5 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <span className="block text-[12px] text-[#6E7787] dark:text-[#8E99AD]">
                  Email
                </span>
                <a
                  href={`mailto:${profile.email}`}
                  className="mt-0.5 text-[15px] font-medium text-[#11151C] dark:text-[#F3F5F8] hover:text-[#1E40AF] dark:hover:text-[#7DA8E8] transition-colors truncate block"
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

            <div className="py-5 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <span className="block text-[12px] text-[#6E7787] dark:text-[#8E99AD]">
                  Phone
                </span>
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                  className="mt-0.5 font-mono-tabular text-[15px] font-medium text-[#11151C] dark:text-[#F3F5F8] hover:text-[#1E40AF] dark:hover:text-[#7DA8E8] transition-colors block"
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
        </div>
      </div>

      {/* Quiet Editorial Footer Strip */}
      <div className="mt-20 pt-8 border-t border-[#11151C]/[0.08] dark:border-[#F3F5F8]/[0.09] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[13px] text-[#6E7787] dark:text-[#8E99AD]">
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
