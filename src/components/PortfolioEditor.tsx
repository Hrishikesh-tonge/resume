import { useState, type ChangeEvent } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import type { Engagement } from '../data/portfolioData';
import type { ThemeMode } from '../utils/portfolioLogic';
import {
  PUBLISHED_CONTENT_FILENAME,
  buildGitHubEditContentUrl,
  loadSavedGitHubBranch,
  loadSavedGitHubRepo,
  parseImportedPortfolioJson,
  saveGitHubBranch,
  saveGitHubRepo,
  type PortfolioContent,
} from '../utils/portfolioStore';
import { isValidPdfBytes } from '../utils/resumeDownload';

type EditorTab =
  | 'profile'
  | 'work'
  | 'experience'
  | 'education'
  | 'capabilities'
  | 'resume';

const EDITOR_TABS: { id: EditorTab; label: string }[] = [
  { id: 'profile', label: 'Hero & Profile' },
  { id: 'work', label: 'Selected Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education & Awards' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'resume', label: 'Publish & Resume' },
];

const WORK_CATEGORIES: Engagement['category'][] = [
  'Data Platforms',
  'Audit Analytics',
  'Applied AI',
  'Scale Systems',
];

interface PortfolioEditorProps {
  content: PortfolioContent;
  theme: ThemeMode;
  hasUnpublishedDraft: boolean;
  onChange: (next: PortfolioContent) => void;
  onDiscardDraft: () => void;
  onResetDefaults: () => void;
  onExit: () => void;
  onToggleTheme: () => void;
}

const INPUT_CLASS =
  'mt-1.5 w-full bg-transparent border-0 border-b border-[#11151C]/20 dark:border-[#F3F5F8]/22 py-2 text-[15px] text-[#11151C] dark:text-[#F3F5F8] placeholder:text-[#6E7787]/65 dark:placeholder:text-[#788396]/70 focus:outline-none focus:border-[#1E40AF] dark:focus:border-[#7DA8E8] transition-colors';

const LABEL_CLASS =
  'block text-[12px] font-medium text-[#525B6B] dark:text-[#9AA5B8]';

export function PortfolioEditor({
  content,
  theme,
  hasUnpublishedDraft,
  onChange,
  onDiscardDraft,
  onResetDefaults,
  onExit,
  onToggleTheme,
}: PortfolioEditorProps) {
  const [activeTab, setActiveTab] = useState<EditorTab>('profile');
  const [confirmingReset, setConfirmingReset] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedJson, setCopiedJson] = useState(false);
  const [githubRepo, setGithubRepo] = useState<string>(loadSavedGitHubRepo);
  const [githubBranch, setGithubBranch] = useState<string>(loadSavedGitHubBranch);

  function showNotice(msg: string) {
    setErrorMessage(null);
    setStatusMessage(msg);
    window.setTimeout(() => {
      setStatusMessage((curr) => (curr === msg ? null : curr));
    }, 3200);
  }

  function updateProfile<K extends keyof PortfolioContent['profile']>(
    field: K,
    value: PortfolioContent['profile'][K]
  ) {
    onChange({
      ...content,
      profile: { ...content.profile, [field]: value },
    });
  }

  function updateEngagement(
    index: number,
    patch: Partial<PortfolioContent['engagements'][number]>
  ) {
    const next = content.engagements.map((item, i) =>
      i === index ? { ...item, ...patch } : item
    );
    onChange({ ...content, engagements: next });
  }

  function moveEngagement(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= content.engagements.length) return;
    const next = [...content.engagements];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    const reindexed = next.map((item, i) => ({
      ...item,
      index: String(i + 1).padStart(2, '0'),
    }));
    onChange({ ...content, engagements: reindexed });
  }

  function addEngagement() {
    const nextIdx = String(content.engagements.length + 1).padStart(2, '0');
    const newItem: Engagement = {
      id: `engagement-${Date.now()}`,
      index: nextIdx,
      title: 'New Engagement Title',
      organization: 'Ernst & Young India',
      domain: 'Domain · Focus',
      category: 'Data Platforms',
      period: '2026',
      summary: 'Concise one-line summary of the engagement.',
      description: 'Full description written cleanly as it is.',
      technologies: ['Snowflake', 'dbt', 'Python'],
    };
    onChange({
      ...content,
      engagements: [...content.engagements, newItem],
    });
    showNotice('Added a new engagement row.');
  }

  function removeEngagement(index: number) {
    const next = content.engagements
      .filter((_, i) => i !== index)
      .map((item, i) => ({
        ...item,
        index: String(i + 1).padStart(2, '0'),
      }));
    onChange({ ...content, engagements: next });
  }

  function updateExperience(
    index: number,
    patch: Partial<PortfolioContent['experience'][number]>
  ) {
    const next = content.experience.map((role, i) =>
      i === index ? { ...role, ...patch } : role
    );
    onChange({ ...content, experience: next });
  }

  function addExperience() {
    onChange({
      ...content,
      experience: [
        ...content.experience,
        {
          id: `role-${Date.now()}`,
          company: 'Organization Name',
          location: 'Mumbai',
          progression: 'Role Title',
          period: '2026 – Present',
          highlights: ['Describe key engineering work delivered in this role.'],
        },
      ],
    });
    showNotice('Added a new experience entry.');
  }

  function removeExperience(index: number) {
    onChange({
      ...content,
      experience: content.experience.filter((_, i) => i !== index),
    });
  }

  function updateEducation(
    index: number,
    patch: Partial<PortfolioContent['education'][number]>
  ) {
    const next = content.education.map((edu, i) =>
      i === index ? { ...edu, ...patch } : edu
    );
    onChange({ ...content, education: next });
  }

  function addEducation() {
    onChange({
      ...content,
      education: [
        ...content.education,
        {
          id: `edu-${Date.now()}`,
          institution: 'Institution Name',
          location: 'Mumbai',
          credential: 'Degree or Diploma',
          period: '2024 – 2026',
        },
      ],
    });
  }

  function removeEducation(index: number) {
    onChange({
      ...content,
      education: content.education.filter((_, i) => i !== index),
    });
  }

  function updateCredential(
    index: number,
    patch: Partial<PortfolioContent['credentials'][number]>
  ) {
    const next = content.credentials.map((cred, i) =>
      i === index ? { ...cred, ...patch } : cred
    );
    onChange({ ...content, credentials: next });
  }

  function addCredential() {
    onChange({
      ...content,
      credentials: [
        ...content.credentials,
        {
          id: `cred-${Date.now()}`,
          title: 'Certification or Award Title',
          issuer: 'Issuer',
          type: 'Certification',
        },
      ],
    });
  }

  function removeCredential(index: number) {
    onChange({
      ...content,
      credentials: content.credentials.filter((_, i) => i !== index),
    });
  }

  function updateCapability(
    index: number,
    patch: Partial<PortfolioContent['capabilities'][number]>
  ) {
    const next = content.capabilities.map((cap, i) =>
      i === index ? { ...cap, ...patch } : cap
    );
    onChange({ ...content, capabilities: next });
  }

  function addCapability() {
    onChange({
      ...content,
      capabilities: [
        ...content.capabilities,
        {
          id: `cap-${Date.now()}`,
          label: 'New Domain',
          items: ['Tool One', 'Tool Two'],
        },
      ],
    });
  }

  function removeCapability(index: number) {
    onChange({
      ...content,
      capabilities: content.capabilities.filter((_, i) => i !== index),
    });
  }

  function handleExportJson() {
    const blob = new Blob([JSON.stringify(content, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = PUBLISHED_CONTENT_FILENAME;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
    showNotice(`Downloaded ${PUBLISHED_CONTENT_FILENAME}.`);
  }

  async function handleCopyJson() {
    const formatted = JSON.stringify(content, null, 2);
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedJson(true);
      showNotice('Copied portfolio-content.json to clipboard.');
      window.setTimeout(() => setCopiedJson(false), 2200);
    } catch {
      setErrorMessage('Clipboard access blocked. Use Download portfolio-content.json instead.');
    }
  }

  const githubEditUrl = buildGitHubEditContentUrl(githubRepo, githubBranch);

  function handleImportJson(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const parsed = parseImportedPortfolioJson(text);
      if (!parsed.ok) {
        setErrorMessage(parsed.error);
        return;
      }
      onChange(parsed.content);
      showNotice('Imported portfolio content from JSON.');
    };
    reader.readAsText(file);
  }

  function handleUploadResumePdf(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    if (file.size > 3_000_000) {
      setErrorMessage('PDF must be under 3 MB for local browser storage.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const arrayBuffer = reader.result;
      if (!(arrayBuffer instanceof ArrayBuffer)) {
        setErrorMessage('Unable to read the selected file.');
        return;
      }
      const bytes = new Uint8Array(arrayBuffer);
      if (!isValidPdfBytes(bytes)) {
        setErrorMessage('The selected file is not a valid PDF document.');
        return;
      }
      let binary = '';
      for (let i = 0; i < bytes.length; i += 1) {
        binary += String.fromCharCode(bytes[i]);
      }
      const dataUrl = `data:application/pdf;base64,${btoa(binary)}`;
      onChange({
        ...content,
        customResumeDataUrl: dataUrl,
        customResumeFileName: file.name,
      });
      showNotice(`Updated resume download to ${file.name}.`);
    };
    reader.readAsArrayBuffer(file);
  }

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#11151C] dark:bg-[#0B0D10] dark:text-[#F3F5F8] transition-colors duration-300">
      {/* Top Bar: Clean 3-zone editor header */}
      <header className="sticky top-0 z-40 bg-[#F7F8FA]/92 dark:bg-[#0B0D10]/92 backdrop-blur-md border-b border-[#11151C]/[0.08] dark:border-[#F3F5F8]/[0.09]">
        <div className="max-w-[1120px] mx-auto px-6 sm:px-10 h-16 flex items-center justify-between gap-6">
          <span className="font-display text-lg font-medium tracking-[-0.015em] whitespace-nowrap shrink-0">
            Portfolio Editor
          </span>

          <span className="hidden sm:inline text-[13px] text-[#525B6B] dark:text-[#9AA5B8] truncate">
            {hasUnpublishedDraft
              ? 'Unpublished local draft — publish JSON to update live site'
              : 'In sync with live public/portfolio-content.json'}
          </span>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              className="px-3 py-1.5 text-[13px] font-medium text-[#525B6B] hover:text-[#11151C] dark:text-[#9AA5B8] dark:hover:text-[#F3F5F8] transition-colors whitespace-nowrap"
            >
              {theme === 'light' ? 'Obsidian' : 'Alabaster'}
            </button>
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium rounded-full bg-[#11151C] text-[#F7F8FA] hover:bg-[#1E40AF] dark:bg-[#F3F5F8] dark:text-[#0B0D10] dark:hover:bg-[#7DA8E8] transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>View Live Site</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1120px] mx-auto px-6 sm:px-10 py-12 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#11151C]/[0.10] dark:border-[#F3F5F8]/[0.11]">
          <div>
            <h1 className="font-display text-3xl sm:text-4xl font-normal tracking-[-0.02em]">
              Edit Portfolio Content
            </h1>
            <p className="mt-2 text-[14px] text-[#525B6B] dark:text-[#9AA5B8]">
              Hidden editor route (<span className="font-mono-tabular">#edit</span> or{' '}
              <span className="font-mono-tabular">Ctrl+Shift+E</span>). Invisible on the public portfolio.
            </p>
          </div>

          {statusMessage && (
            <p
              role="status"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#1E40AF] dark:text-[#7DA8E8]"
            >
              <Check className="w-4 h-4" aria-hidden="true" />
              <span>{statusMessage}</span>
            </p>
          )}
          {errorMessage && (
            <p
              role="alert"
              className="text-[13px] font-medium text-[#B91C1C] dark:text-[#FCA5A5]"
            >
              {errorMessage}
            </p>
          )}
        </div>

        {/* Section Tabs */}
        <div
          role="tablist"
          aria-label="Portfolio editor sections"
          className="mt-8 inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-[#EEF1F6] dark:bg-[#141922]"
        >
          {EDITOR_TABS.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 text-[13px] font-medium rounded-full transition-colors whitespace-nowrap shrink-0 ${
                  selected
                    ? 'bg-[#FFFFFF] text-[#11151C] shadow-xs dark:bg-[#F3F5F8] dark:text-[#0B0D10]'
                    : 'text-[#525B6B] hover:text-[#11151C] dark:text-[#9AA5B8] dark:hover:text-[#F3F5F8]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab 1: Hero & Profile */}
        {activeTab === 'profile' && (
          <section className="mt-12 max-w-3xl space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <label htmlFor="edit-name" className={LABEL_CLASS}>
                  Full Name
                </label>
                <input
                  id="edit-name"
                  type="text"
                  value={content.profile.name}
                  onChange={(e) => updateProfile('name', e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label htmlFor="edit-role" className={LABEL_CLASS}>
                  Role Line
                </label>
                <input
                  id="edit-role"
                  type="text"
                  value={content.profile.role}
                  onChange={(e) => updateProfile('role', e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div>
              <label htmlFor="edit-headline" className={LABEL_CLASS}>
                Hero Headline
              </label>
              <input
                id="edit-headline"
                type="text"
                value={content.profile.headline}
                onChange={(e) => updateProfile('headline', e.target.value)}
                className={INPUT_CLASS}
              />
            </div>

            <div>
              <label htmlFor="edit-summary" className={LABEL_CLASS}>
                Hero Summary
              </label>
              <textarea
                id="edit-summary"
                rows={4}
                value={content.profile.summary}
                onChange={(e) => updateProfile('summary', e.target.value)}
                className={`${INPUT_CLASS} resize-y`}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div>
                <label htmlFor="edit-location" className={LABEL_CLASS}>
                  Location
                </label>
                <input
                  id="edit-location"
                  type="text"
                  value={content.profile.location}
                  onChange={(e) => updateProfile('location', e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label htmlFor="edit-email" className={LABEL_CLASS}>
                  Email
                </label>
                <input
                  id="edit-email"
                  type="email"
                  value={content.profile.email}
                  onChange={(e) => updateProfile('email', e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label htmlFor="edit-phone" className={LABEL_CLASS}>
                  Phone
                </label>
                <input
                  id="edit-phone"
                  type="text"
                  value={content.profile.phone}
                  onChange={(e) => updateProfile('phone', e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div>
                <label htmlFor="edit-linkedin" className={LABEL_CLASS}>
                  LinkedIn URL
                </label>
                <input
                  id="edit-linkedin"
                  type="url"
                  value={content.profile.linkedinUrl}
                  onChange={(e) => updateProfile('linkedinUrl', e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>
              <div>
                <label htmlFor="edit-hackerrank" className={LABEL_CLASS}>
                  HackerRank URL
                </label>
                <input
                  id="edit-hackerrank"
                  type="url"
                  value={content.profile.hackerrankUrl}
                  onChange={(e) => updateProfile('hackerrankUrl', e.target.value)}
                  className={INPUT_CLASS}
                />
              </div>
            </div>
          </section>
        )}

        {/* Tab 2: Selected Work */}
        {activeTab === 'work' && (
          <section className="mt-12 space-y-10">
            <div className="flex items-center justify-between">
              <p className="text-[14px] text-[#525B6B] dark:text-[#9AA5B8]">
                {content.engagements.length} engagements listed
              </p>
              <button
                type="button"
                onClick={addEngagement}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium rounded-full border border-[#11151C]/20 dark:border-[#F3F5F8]/22 hover:border-[#1E40AF] hover:text-[#1E40AF] dark:hover:border-[#7DA8E8] dark:hover:text-[#7DA8E8] transition-colors"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Add Engagement</span>
              </button>
            </div>

            <div className="divide-y divide-[#11151C]/[0.10] dark:divide-[#F3F5F8]/[0.11] border-t border-b border-[#11151C]/[0.10] dark:border-[#F3F5F8]/[0.11]">
              {content.engagements.map((item, idx) => (
                <div key={item.id} className="py-8 space-y-6">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono-tabular text-[13px] text-[#6E7787] dark:text-[#8E99AD]">
                      Entry {item.index}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => moveEngagement(idx, -1)}
                        disabled={idx === 0}
                        aria-label={`Move ${item.title} up`}
                        className="p-2 text-[#525B6B] hover:text-[#11151C] disabled:opacity-30 dark:text-[#9AA5B8] dark:hover:text-[#F3F5F8]"
                      >
                        <ArrowUp className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => moveEngagement(idx, 1)}
                        disabled={idx === content.engagements.length - 1}
                        aria-label={`Move ${item.title} down`}
                        className="p-2 text-[#525B6B] hover:text-[#11151C] disabled:opacity-30 dark:text-[#9AA5B8] dark:hover:text-[#F3F5F8]"
                      >
                        <ArrowDown className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => removeEngagement(idx)}
                        aria-label={`Delete ${item.title}`}
                        className="p-2 text-[#525B6B] hover:text-[#B91C1C] dark:text-[#9AA5B8] dark:hover:text-[#FCA5A5]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor={`work-title-${item.id}`} className={LABEL_CLASS}>
                        Title
                      </label>
                      <input
                        id={`work-title-${item.id}`}
                        type="text"
                        value={item.title}
                        onChange={(e) => updateEngagement(idx, { title: e.target.value })}
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor={`work-org-${item.id}`} className={LABEL_CLASS}>
                        Organization
                      </label>
                      <input
                        id={`work-org-${item.id}`}
                        type="text"
                        value={item.organization}
                        onChange={(e) =>
                          updateEngagement(idx, { organization: e.target.value })
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div>
                      <label htmlFor={`work-cat-${item.id}`} className={LABEL_CLASS}>
                        Category
                      </label>
                      <select
                        id={`work-cat-${item.id}`}
                        value={item.category}
                        onChange={(e) =>
                          updateEngagement(idx, {
                            category: e.target.value as Engagement['category'],
                          })
                        }
                        className={`${INPUT_CLASS} bg-[#F7F8FA] dark:bg-[#0B0D10]`}
                      >
                        {WORK_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor={`work-domain-${item.id}`} className={LABEL_CLASS}>
                        Domain Label
                      </label>
                      <input
                        id={`work-domain-${item.id}`}
                        type="text"
                        value={item.domain}
                        onChange={(e) => updateEngagement(idx, { domain: e.target.value })}
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor={`work-period-${item.id}`} className={LABEL_CLASS}>
                        Period
                      </label>
                      <input
                        id={`work-period-${item.id}`}
                        type="text"
                        value={item.period}
                        onChange={(e) => updateEngagement(idx, { period: e.target.value })}
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor={`work-summary-${item.id}`} className={LABEL_CLASS}>
                      Short Summary (shown when collapsed)
                    </label>
                    <input
                      id={`work-summary-${item.id}`}
                      type="text"
                      value={item.summary}
                      onChange={(e) => updateEngagement(idx, { summary: e.target.value })}
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label htmlFor={`work-desc-${item.id}`} className={LABEL_CLASS}>
                      Full Description
                    </label>
                    <textarea
                      id={`work-desc-${item.id}`}
                      rows={3}
                      value={item.description}
                      onChange={(e) =>
                        updateEngagement(idx, { description: e.target.value })
                      }
                      className={`${INPUT_CLASS} resize-y`}
                    />
                  </div>

                  <div>
                    <label htmlFor={`work-stack-${item.id}`} className={LABEL_CLASS}>
                      Stack (comma-separated)
                    </label>
                    <input
                      id={`work-stack-${item.id}`}
                      type="text"
                      value={item.technologies.join(', ')}
                      onChange={(e) =>
                        updateEngagement(idx, {
                          technologies: e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tab 3: Experience */}
        {activeTab === 'experience' && (
          <section className="mt-12 space-y-10">
            <div className="flex items-center justify-between">
              <p className="text-[14px] text-[#525B6B] dark:text-[#9AA5B8]">
                {content.experience.length} roles listed
              </p>
              <button
                type="button"
                onClick={addExperience}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium rounded-full border border-[#11151C]/20 dark:border-[#F3F5F8]/22 hover:border-[#1E40AF] hover:text-[#1E40AF] dark:hover:border-[#7DA8E8] dark:hover:text-[#7DA8E8] transition-colors"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Add Role</span>
              </button>
            </div>

            <div className="divide-y divide-[#11151C]/[0.10] dark:divide-[#F3F5F8]/[0.11] border-t border-b border-[#11151C]/[0.10] dark:border-[#F3F5F8]/[0.11]">
              {content.experience.map((role, idx) => (
                <div key={role.id} className="py-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg">{role.company || 'Role'}</span>
                    <button
                      type="button"
                      onClick={() => removeExperience(idx)}
                      aria-label={`Delete ${role.company}`}
                      className="p-2 text-[#525B6B] hover:text-[#B91C1C] dark:text-[#9AA5B8] dark:hover:text-[#FCA5A5]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor={`exp-company-${role.id}`} className={LABEL_CLASS}>
                        Company
                      </label>
                      <input
                        id={`exp-company-${role.id}`}
                        type="text"
                        value={role.company}
                        onChange={(e) => updateExperience(idx, { company: e.target.value })}
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor={`exp-role-${role.id}`} className={LABEL_CLASS}>
                        Role / Progression
                      </label>
                      <input
                        id={`exp-role-${role.id}`}
                        type="text"
                        value={role.progression}
                        onChange={(e) =>
                          updateExperience(idx, { progression: e.target.value })
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor={`exp-period-${role.id}`} className={LABEL_CLASS}>
                        Period
                      </label>
                      <input
                        id={`exp-period-${role.id}`}
                        type="text"
                        value={role.period}
                        onChange={(e) => updateExperience(idx, { period: e.target.value })}
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label htmlFor={`exp-loc-${role.id}`} className={LABEL_CLASS}>
                        Location
                      </label>
                      <input
                        id={`exp-loc-${role.id}`}
                        type="text"
                        value={role.location}
                        onChange={(e) => updateExperience(idx, { location: e.target.value })}
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor={`exp-highlights-${role.id}`} className={LABEL_CLASS}>
                      Accomplishments (one per line)
                    </label>
                    <textarea
                      id={`exp-highlights-${role.id}`}
                      rows={Math.max(3, role.highlights.length + 1)}
                      value={role.highlights.join('\n')}
                      onChange={(e) =>
                        updateExperience(idx, {
                          highlights: e.target.value
                            .split('\n')
                            .map((line) => line.trim())
                            .filter(Boolean),
                        })
                      }
                      className={`${INPUT_CLASS} resize-y`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tab 4: Education & Awards */}
        {activeTab === 'education' && (
          <section className="mt-12 space-y-14">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#11151C]/[0.10] dark:border-[#F3F5F8]/[0.11]">
                <h2 className="font-display text-2xl">Education</h2>
                <button
                  type="button"
                  onClick={addEducation}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium rounded-full border border-[#11151C]/20 dark:border-[#F3F5F8]/22 hover:border-[#1E40AF] hover:text-[#1E40AF] dark:hover:border-[#7DA8E8] dark:hover:text-[#7DA8E8] transition-colors"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Add Education</span>
                </button>
              </div>

              <div className="divide-y divide-[#11151C]/[0.10] dark:divide-[#F3F5F8]/[0.11]">
                {content.education.map((edu, idx) => (
                  <div key={edu.id} className="py-7 space-y-5">
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => removeEducation(idx)}
                        aria-label={`Delete ${edu.credential}`}
                        className="p-2 text-[#525B6B] hover:text-[#B91C1C] dark:text-[#9AA5B8] dark:hover:text-[#FCA5A5]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label htmlFor={`edu-cred-${edu.id}`} className={LABEL_CLASS}>
                          Degree / Diploma
                        </label>
                        <input
                          id={`edu-cred-${edu.id}`}
                          type="text"
                          value={edu.credential}
                          onChange={(e) =>
                            updateEducation(idx, { credential: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor={`edu-inst-${edu.id}`} className={LABEL_CLASS}>
                          Institution
                        </label>
                        <input
                          id={`edu-inst-${edu.id}`}
                          type="text"
                          value={edu.institution}
                          onChange={(e) =>
                            updateEducation(idx, { institution: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor={`edu-period-${edu.id}`} className={LABEL_CLASS}>
                          Period
                        </label>
                        <input
                          id={`edu-period-${edu.id}`}
                          type="text"
                          value={edu.period}
                          onChange={(e) => updateEducation(idx, { period: e.target.value })}
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor={`edu-loc-${edu.id}`} className={LABEL_CLASS}>
                          Location
                        </label>
                        <input
                          id={`edu-loc-${edu.id}`}
                          type="text"
                          value={edu.location}
                          onChange={(e) =>
                            updateEducation(idx, { location: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between pb-4 border-b border-[#11151C]/[0.10] dark:border-[#F3F5F8]/[0.11]">
                <h2 className="font-display text-2xl">Certifications &amp; Awards</h2>
                <button
                  type="button"
                  onClick={addCredential}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium rounded-full border border-[#11151C]/20 dark:border-[#F3F5F8]/22 hover:border-[#1E40AF] hover:text-[#1E40AF] dark:hover:border-[#7DA8E8] dark:hover:text-[#7DA8E8] transition-colors"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                  <span>Add Entry</span>
                </button>
              </div>

              <div className="divide-y divide-[#11151C]/[0.10] dark:divide-[#F3F5F8]/[0.11]">
                {content.credentials.map((cred, idx) => (
                  <div key={cred.id} className="py-7 space-y-5">
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={() => removeCredential(idx)}
                        aria-label={`Delete ${cred.title}`}
                        className="p-2 text-[#525B6B] hover:text-[#B91C1C] dark:text-[#9AA5B8] dark:hover:text-[#FCA5A5]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                      <div>
                        <label htmlFor={`cred-title-${cred.id}`} className={LABEL_CLASS}>
                          Title
                        </label>
                        <input
                          id={`cred-title-${cred.id}`}
                          type="text"
                          value={cred.title}
                          onChange={(e) => updateCredential(idx, { title: e.target.value })}
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor={`cred-issuer-${cred.id}`} className={LABEL_CLASS}>
                          Issuer
                        </label>
                        <input
                          id={`cred-issuer-${cred.id}`}
                          type="text"
                          value={cred.issuer}
                          onChange={(e) =>
                            updateCredential(idx, { issuer: e.target.value })
                          }
                          className={INPUT_CLASS}
                        />
                      </div>
                      <div>
                        <label htmlFor={`cred-type-${cred.id}`} className={LABEL_CLASS}>
                          Type
                        </label>
                        <select
                          id={`cred-type-${cred.id}`}
                          value={cred.type}
                          onChange={(e) =>
                            updateCredential(idx, {
                              type:
                                e.target.value === 'Recognition'
                                  ? 'Recognition'
                                  : 'Certification',
                            })
                          }
                          className={`${INPUT_CLASS} bg-[#F7F8FA] dark:bg-[#0B0D10]`}
                        >
                          <option value="Certification">Certification</option>
                          <option value="Recognition">Recognition</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Tab 5: Capabilities */}
        {activeTab === 'capabilities' && (
          <section className="mt-12 space-y-8">
            <div className="flex items-center justify-between">
              <p className="text-[14px] text-[#525B6B] dark:text-[#9AA5B8]">
                {content.capabilities.length} capability groups
              </p>
              <button
                type="button"
                onClick={addCapability}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium rounded-full border border-[#11151C]/20 dark:border-[#F3F5F8]/22 hover:border-[#1E40AF] hover:text-[#1E40AF] dark:hover:border-[#7DA8E8] dark:hover:text-[#7DA8E8] transition-colors"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Add Group</span>
              </button>
            </div>

            <div className="divide-y divide-[#11151C]/[0.10] dark:divide-[#F3F5F8]/[0.11] border-t border-b border-[#11151C]/[0.10] dark:border-[#F3F5F8]/[0.11]">
              {content.capabilities.map((cap, idx) => (
                <div
                  key={cap.id}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-end"
                >
                  <div className="sm:col-span-4">
                    <label htmlFor={`cap-label-${cap.id}`} className={LABEL_CLASS}>
                      Category Label
                    </label>
                    <input
                      id={`cap-label-${cap.id}`}
                      type="text"
                      value={cap.label}
                      onChange={(e) => updateCapability(idx, { label: e.target.value })}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className="sm:col-span-7">
                    <label htmlFor={`cap-items-${cap.id}`} className={LABEL_CLASS}>
                      Skills (comma-separated)
                    </label>
                    <input
                      id={`cap-items-${cap.id}`}
                      type="text"
                      value={cap.items.join(', ')}
                      onChange={(e) =>
                        updateCapability(idx, {
                          items: e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className="sm:col-span-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => removeCapability(idx)}
                      aria-label={`Delete ${cap.label}`}
                      className="p-2 text-[#525B6B] hover:text-[#B91C1C] dark:text-[#9AA5B8] dark:hover:text-[#FCA5A5]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tab 6: Publish to GitHub & Resume PDF */}
        {activeTab === 'resume' && (
          <section className="mt-12 max-w-2xl divide-y divide-[#11151C]/[0.10] dark:divide-[#F3F5F8]/[0.11] border-t border-b border-[#11151C]/[0.10] dark:border-[#F3F5F8]/[0.11]">
            <div className="py-8 space-y-6">
              <div>
                <h2 className="font-display text-2xl">Publish Changes Live (GitHub Pages)</h2>
                <p className="mt-2 text-[14px] leading-[1.65] text-[#525B6B] dark:text-[#9AA5B8]">
                  Every visitor loads your site from{' '}
                  <span className="font-mono-tabular text-[#11151C] dark:text-[#F3F5F8]">
                    public/portfolio-content.json
                  </span>
                  . After editing here, export or copy the updated JSON and replace that file in GitHub—GitHub Actions rebuilds and publishes your changes globally in about a minute.
                </p>
                <p className="mt-3 text-[13px] font-medium text-[#1E40AF] dark:text-[#7DA8E8]">
                  {hasUnpublishedDraft
                    ? 'Status: Unpublished local edits ready to export.'
                    : 'Status: In sync with live public/portfolio-content.json.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium rounded-full bg-[#11151C] text-[#F7F8FA] hover:bg-[#1E40AF] dark:bg-[#F3F5F8] dark:text-[#0B0D10] dark:hover:bg-[#7DA8E8] transition-colors"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Download portfolio-content.json</span>
                </button>

                <button
                  type="button"
                  onClick={() => void handleCopyJson()}
                  className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium rounded-full border border-[#11151C]/20 dark:border-[#F3F5F8]/22 hover:border-[#1E40AF] hover:text-[#1E40AF] dark:hover:border-[#7DA8E8] dark:hover:text-[#7DA8E8] transition-colors"
                >
                  {copiedJson ? (
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  )}
                  <span>{copiedJson ? 'Copied JSON' : 'Copy JSON'}</span>
                </button>

                {hasUnpublishedDraft && (
                  <button
                    type="button"
                    onClick={() => {
                      onDiscardDraft();
                      showNotice('Discarded local draft and synced from live file.');
                    }}
                    className="px-3 py-2 text-[13px] font-medium text-[#525B6B] hover:text-[#11151C] dark:text-[#9AA5B8] dark:hover:text-[#F3F5F8]"
                  >
                    Discard local draft
                  </button>
                )}
              </div>

              <div className="pt-2 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6">
                  <div className="sm:col-span-8">
                    <label htmlFor="github-repo-slug" className={LABEL_CLASS}>
                      GitHub Repository Shortcut (optional, e.g. username/repo)
                    </label>
                    <input
                      id="github-repo-slug"
                      type="text"
                      placeholder="username/portfolio"
                      value={githubRepo}
                      onChange={(e) => {
                        setGithubRepo(e.target.value);
                        saveGitHubRepo(e.target.value);
                      }}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label htmlFor="github-branch-name" className={LABEL_CLASS}>
                      Branch
                    </label>
                    <input
                      id="github-branch-name"
                      type="text"
                      placeholder="main"
                      value={githubBranch}
                      onChange={(e) => {
                        setGithubBranch(e.target.value);
                        saveGitHubBranch(e.target.value);
                      }}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                {githubEditUrl ? (
                  <a
                    href={githubEditUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#1E40AF] dark:text-[#7DA8E8] hover:underline underline-offset-4"
                  >
                    <span>Open public/portfolio-content.json in GitHub editor</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                ) : (
                  githubRepo.trim().length > 0 && (
                    <p className="text-[12px] text-[#B91C1C] dark:text-[#FCA5A5]">
                      Enter a valid repository like username/repo or a https://github.com/username/repo URL.
                    </p>
                  )
                )}
              </div>
            </div>

            <div className="py-8">
              <h2 className="font-display text-2xl">Resume PDF File</h2>
              <p className="mt-2 text-[14px] text-[#525B6B] dark:text-[#9AA5B8]">
                Active file:{' '}
                <span className="font-medium text-[#11151C] dark:text-[#F3F5F8]">
                  {content.customResumeFileName || 'Original 2026 LaTeX Resume PDF'}
                </span>
                . Uploading a replacement PDF embeds it inside{' '}
                <span className="font-mono-tabular">portfolio-content.json</span> so it publishes with your JSON update.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <label className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium rounded-full border border-[#11151C]/20 dark:border-[#F3F5F8]/22 hover:border-[#1E40AF] hover:text-[#1E40AF] dark:hover:border-[#7DA8E8] dark:hover:text-[#7DA8E8] transition-colors cursor-pointer">
                  <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Upload Replacement PDF</span>
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={handleUploadResumePdf}
                    className="sr-only"
                  />
                </label>

                {content.customResumeDataUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      onChange({
                        ...content,
                        customResumeDataUrl: null,
                        customResumeFileName: null,
                      });
                      showNotice('Restored original 2026 LaTeX resume PDF.');
                    }}
                    className="px-4 py-2 text-[13px] font-medium text-[#525B6B] hover:text-[#11151C] dark:text-[#9AA5B8] dark:hover:text-[#F3F5F8]"
                  >
                    Restore original PDF
                  </button>
                )}
              </div>
            </div>

            <div className="py-8">
              <h2 className="font-display text-2xl">Import JSON</h2>
              <p className="mt-2 text-[14px] text-[#525B6B] dark:text-[#9AA5B8]">
                Load a previously exported{' '}
                <span className="font-mono-tabular">portfolio-content.json</span> file into the editor.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <label className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium rounded-full border border-[#11151C]/20 dark:border-[#F3F5F8]/22 hover:border-[#1E40AF] hover:text-[#1E40AF] dark:hover:border-[#7DA8E8] dark:hover:text-[#7DA8E8] transition-colors cursor-pointer">
                  <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Import JSON</span>
                  <input
                    type="file"
                    accept="application/json,.json"
                    onChange={handleImportJson}
                    className="sr-only"
                  />
                </label>
              </div>
            </div>

            <div className="py-8">
              <h2 className="font-display text-2xl">Reset to Original Resume</h2>
              <p className="mt-2 text-[14px] text-[#525B6B] dark:text-[#9AA5B8]">
                Restore the original built-in 2026 resume defaults in this editor.
              </p>
              <div className="mt-5 flex items-center gap-4">
                {confirmingReset ? (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        onResetDefaults();
                        setConfirmingReset(false);
                        showNotice('Restored default resume content.');
                      }}
                      className="px-4 py-2 text-[13px] font-medium rounded-full bg-[#B91C1C] text-white hover:bg-[#991B1B] transition-colors"
                    >
                      Confirm Reset
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmingReset(false)}
                      className="px-4 py-2 text-[13px] font-medium text-[#525B6B] hover:text-[#11151C] dark:text-[#9AA5B8] dark:hover:text-[#F3F5F8]"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmingReset(true)}
                    className="inline-flex items-center gap-2 px-4 py-2 text-[13px] font-medium rounded-full border border-[#B91C1C]/35 text-[#B91C1C] dark:border-[#FCA5A5]/35 dark:text-[#FCA5A5] hover:bg-[#B91C1C]/8 transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Reset to Defaults</span>
                  </button>
                )}
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
