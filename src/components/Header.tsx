import { useState, type MouseEvent } from 'react';
import { ArrowDownToLine, Menu, X } from 'lucide-react';
import { RESUME_DOWNLOAD_NAME, RESUME_PDF_PATH } from '../data/portfolioData';

const NAV_LINKS = [
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#contact', label: 'Contact' },
];

interface HeaderProps {
  brandName: string;
  onDownloadResume: () => void;
}

export function Header({ brandName, onDownloadResume }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  function handleResumeClick(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    onDownloadResume();
  }

  return (
    <header className="sticky top-0 z-40 bg-[#F7F8FA]/88 dark:bg-[#0B0D10]/88 backdrop-blur-md border-b border-[#11151C]/[0.07] dark:border-[#F3F5F8]/[0.08] transition-colors duration-300">
      <div className="max-w-[1220px] mx-auto px-6 sm:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-medium tracking-[-0.015em] text-[#11151C] dark:text-[#F3F5F8] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] dark:focus-visible:ring-[#7DA8E8] rounded-sm"
        >
          {brandName}
        </a>

        {/* Zone 2: 4 Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[14px] font-medium text-[#525B6B] dark:text-[#9AA5B8]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#11151C] dark:hover:text-[#F3F5F8] after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#1E40AF] dark:after:bg-[#7DA8E8] after:transition-transform after:duration-200 hover:after:scale-x-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] dark:focus-visible:ring-[#7DA8E8] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action (Direct LaTeX Resume Download) */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={RESUME_PDF_PATH}
            download={RESUME_DOWNLOAD_NAME}
            onClick={handleResumeClick}
            className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium rounded-full bg-[#11151C] text-[#F7F8FA] hover:bg-[#1E40AF] dark:bg-[#F3F5F8] dark:text-[#0B0D10] dark:hover:bg-[#7DA8E8] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1E40AF] dark:focus-visible:ring-[#7DA8E8]"
          >
            <span>Resume</span>
            <ArrowDownToLine className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#11151C] dark:text-[#F3F5F8] hover:bg-[#11151C]/[0.06] dark:hover:bg-[#F3F5F8]/[0.08] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] dark:focus-visible:ring-[#7DA8E8]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Sheet */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#11151C]/[0.08] dark:border-[#F3F5F8]/[0.09] bg-[#F7F8FA] dark:bg-[#0B0D10] px-6 py-4"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 text-[15px] font-medium text-[#11151C] dark:text-[#F3F5F8] border-b border-[#11151C]/[0.06] dark:border-[#F3F5F8]/[0.07] last:border-b-0"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
