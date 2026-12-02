import { useCallback, useEffect, useState, type MouseEvent } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { ArrowDown, ArrowDownToLine, Moon, Sun } from 'lucide-react';
import { RESUME_DOWNLOAD_NAME, RESUME_PDF_PATH } from './data/portfolioData';
import type { ThemeMode } from './utils/portfolioLogic';
import { downloadOriginalResume } from './utils/resumeDownload';
import {
  arePortfolioContentsEqual,
  clearPortfolioContent,
  fetchPublishedPortfolioContent,
  getDefaultPortfolioContent,
  isEditModeLocation,
  loadLocalDraft,
  loadPortfolioContent,
  savePortfolioContent,
  type PortfolioContent,
} from './utils/portfolioStore';
import { Header } from './components/Header';
import {
  HeroSculpture,
  OrganicWaveDivider,
  ScrollProgressLine,
} from './components/OrganicVisuals';
import { SelectedWork } from './components/SelectedWork';
import { ExperienceSection } from './components/ExperienceSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ContactSection } from './components/ContactSection';
import { PortfolioEditor } from './components/PortfolioEditor';

const THEME_STORAGE_KEY = 'ht-portfolio-theme';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') {
    return 'light';
  }
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    return saved === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function readEditRoute(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  return isEditModeLocation(window.location.hash, window.location.search);
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [publishedContent, setPublishedContent] = useState<PortfolioContent>(
    getDefaultPortfolioContent
  );
  const [content, setContent] = useState<PortfolioContent>(loadPortfolioContent);
  const [isEditMode, setIsEditMode] = useState<boolean>(readEditRoute);

  useEffect(() => {
    let active = true;
    void fetchPublishedPortfolioContent(import.meta.env.BASE_URL).then((remote) => {
      if (!active || !remote) {
        return;
      }
      setPublishedContent(remote);
      const localDraft = loadLocalDraft();
      if (!localDraft) {
        setContent(remote);
      } else if (arePortfolioContentsEqual(localDraft, remote)) {
        clearPortfolioContent();
        setContent(remote);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [theme]);

  useEffect(() => {
    function syncRoute() {
      setIsEditMode(readEditRoute());
    }

    function handleShortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.key.toLowerCase() === 'e') {
        event.preventDefault();
        if (readEditRoute()) {
          window.history.replaceState(null, '', window.location.pathname);
          setIsEditMode(false);
        } else {
          window.location.hash = '#edit';
          setIsEditMode(true);
        }
      }
    }

    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('keydown', handleShortcut);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('keydown', handleShortcut);
    };
  }, []);

  const hasUnpublishedDraft = !arePortfolioContentsEqual(content, publishedContent);

  const handleContentChange = useCallback(
    (next: PortfolioContent) => {
      setContent(next);
      if (arePortfolioContentsEqual(next, publishedContent)) {
        clearPortfolioContent();
      } else {
        savePortfolioContent(next);
      }
    },
    [publishedContent]
  );

  const handleDiscardDraft = useCallback(() => {
    clearPortfolioContent();
    setContent(publishedContent);
  }, [publishedContent]);

  const handleResetDefaults = useCallback(() => {
    const defaults = getDefaultPortfolioContent();
    setContent(defaults);
    if (arePortfolioContentsEqual(defaults, publishedContent)) {
      clearPortfolioContent();
    } else {
      savePortfolioContent(defaults);
    }
  }, [publishedContent]);

  const handleExitEditor = useCallback(() => {
    window.history.replaceState(null, '', window.location.pathname);
    setIsEditMode(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleDownloadResume = useCallback(() => {
    void downloadOriginalResume({
      customDataUrl: content.customResumeDataUrl,
      customFileName: content.customResumeFileName,
    });
  }, [content.customResumeDataUrl, content.customResumeFileName]);

  if (isEditMode) {
    return (
      <MotionConfig reducedMotion="user">
        <PortfolioEditor
          content={content}
          theme={theme}
          hasUnpublishedDraft={hasUnpublishedDraft}
          onChange={handleContentChange}
          onDiscardDraft={handleDiscardDraft}
          onResetDefaults={handleResetDefaults}
          onExit={handleExitEditor}
          onToggleTheme={() => setTheme((curr) => (curr === 'light' ? 'dark' : 'light'))}
        />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div
        id="top"
        className="min-h-screen bg-[#F7F8FA] text-[#11151C] dark:bg-[#0B0D10] dark:text-[#F3F5F8] transition-colors duration-500 overflow-x-clip"
      >
        <ScrollProgressLine />
        <Header
          brandName={content.profile.name}
          onDownloadResume={handleDownloadResume}
        />

        <main>
          {/* Hero Section */}
          <section
            aria-labelledby="hero-heading"
            className="relative max-w-[1220px] mx-auto px-6 sm:px-10 pt-10 sm:pt-14 pb-16 sm:pb-24"
          >
            {/* Quiet Utility Rail: Identity Context + Hybrid Alabaster/Obsidian Theme Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-12 sm:pb-16">
              <p className="text-[13px] text-[#525B6B] dark:text-[#9AA5B8]">
                {content.profile.role} · {content.profile.location.split(',')[0]}
              </p>

              <div
                role="group"
                aria-label="Appearance theme"
                className="inline-flex items-center gap-1 p-1 rounded-full bg-[#EEF1F6] dark:bg-[#141922]"
              >
                <button
                  type="button"
                  onClick={() => setTheme('light')}
                  aria-pressed={theme === 'light'}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] dark:focus-visible:ring-[#7DA8E8] ${
                    theme === 'light'
                      ? 'bg-[#FFFFFF] text-[#11151C] shadow-xs'
                      : 'text-[#A2AEC2] hover:text-[#F3F5F8]'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Alabaster</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTheme('dark')}
                  aria-pressed={theme === 'dark'}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[12px] font-medium rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E40AF] dark:focus-visible:ring-[#7DA8E8] ${
                    theme === 'dark'
                      ? 'bg-[#F3F5F8] text-[#0B0D10] shadow-xs'
                      : 'text-[#525B6B] hover:text-[#11151C]'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Obsidian</span>
                </button>
              </div>
            </div>

            {/* Asymmetric Editorial Hero Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-7"
              >
                <h1
                  id="hero-heading"
                  className="font-display text-[clamp(2.45rem,4.5vw,4.15rem)] leading-[1.08] font-normal tracking-[-0.025em] text-[#11151C] dark:text-[#F3F5F8] [text-wrap:balance]"
                >
                  {content.profile.headline}
                </h1>

                <p className="mt-7 max-w-[60ch] text-[16px] sm:text-[17px] leading-[1.72] text-[#525B6B] dark:text-[#9AA5B8]">
                  {content.profile.summary}
                </p>

                <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <a
                    href="#work"
                    className="inline-flex items-center gap-2.5 text-[14px] font-medium text-[#11151C] dark:text-[#F3F5F8] hover:text-[#1E40AF] dark:hover:text-[#7DA8E8] transition-colors whitespace-nowrap group"
                  >
                    <span>Explore selected work</span>
                    <ArrowDown
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href={RESUME_PDF_PATH}
                    download={content.customResumeFileName || RESUME_DOWNLOAD_NAME}
                    onClick={(event: MouseEvent<HTMLAnchorElement>) => {
                      event.preventDefault();
                      handleDownloadResume();
                    }}
                    className="inline-flex items-center gap-2 text-[14px] font-medium text-[#525B6B] hover:text-[#1E40AF] dark:text-[#9AA5B8] dark:hover:text-[#7DA8E8] transition-colors whitespace-nowrap"
                  >
                    <ArrowDownToLine className="w-4 h-4" aria-hidden="true" />
                    <span>Download original resume (PDF)</span>
                  </a>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.85, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="lg:col-span-5"
              >
                <HeroSculpture theme={theme} />
              </motion.div>
            </div>
          </section>

          <OrganicWaveDivider variant="gentle" />

          <SelectedWork engagements={content.engagements} />

          <OrganicWaveDivider variant="flowing" />

          <ExperienceSection
            experience={content.experience}
            education={content.education}
            credentials={content.credentials}
          />

          <OrganicWaveDivider variant="reverse" />

          <CapabilitiesSection capabilities={content.capabilities} />

          <OrganicWaveDivider variant="gentle" />
        </main>

        <ContactSection
          profile={content.profile}
          theme={theme}
          onSelectTheme={setTheme}
          onDownloadResume={handleDownloadResume}
        />
      </div>
    </MotionConfig>
  );
}
