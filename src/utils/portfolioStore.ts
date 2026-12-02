import {
  CAPABILITIES,
  CREDENTIALS,
  EDUCATION,
  ENGAGEMENTS,
  EXPERIENCE,
  PROFILE,
  RESUME_DOWNLOAD_NAME,
  type CapabilityGroup,
  type CredentialEntry,
  type EducationEntry,
  type Engagement,
  type ExperienceRole,
} from '../data/portfolioData';

export type ProfileData = typeof PROFILE;

export interface PortfolioContent {
  profile: ProfileData;
  engagements: Engagement[];
  experience: ExperienceRole[];
  education: EducationEntry[];
  credentials: CredentialEntry[];
  capabilities: CapabilityGroup[];
  customResumeDataUrl: string | null;
  customResumeFileName: string | null;
}

export const PORTFOLIO_STORAGE_KEY = 'ht-portfolio-content-v1';

export function getDefaultPortfolioContent(): PortfolioContent {
  return {
    profile: { ...PROFILE },
    engagements: ENGAGEMENTS.map((item) => ({
      ...item,
      technologies: [...item.technologies],
    })),
    experience: EXPERIENCE.map((role) => ({
      ...role,
      highlights: [...role.highlights],
    })),
    education: EDUCATION.map((edu) => ({ ...edu })),
    credentials: CREDENTIALS.map((cred) => ({ ...cred })),
    capabilities: CAPABILITIES.map((cap) => ({
      ...cap,
      items: [...cap.items],
    })),
    customResumeDataUrl: null,
    customResumeFileName: null,
  };
}

function isObjectRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function validatePortfolioContent(
  input: unknown
): { ok: true; content: PortfolioContent } | { ok: false; error: string } {
  if (!isObjectRecord(input)) {
    return { ok: false, error: 'Invalid format: expected a JSON object.' };
  }

  const defaults = getDefaultPortfolioContent();

  if (!isObjectRecord(input.profile)) {
    return { ok: false, error: 'Missing or invalid "profile" section.' };
  }
  if (!Array.isArray(input.engagements)) {
    return { ok: false, error: 'Missing or invalid "engagements" list.' };
  }
  if (!Array.isArray(input.experience)) {
    return { ok: false, error: 'Missing or invalid "experience" list.' };
  }
  if (!Array.isArray(input.education)) {
    return { ok: false, error: 'Missing or invalid "education" list.' };
  }
  if (!Array.isArray(input.credentials)) {
    return { ok: false, error: 'Missing or invalid "credentials" list.' };
  }
  if (!Array.isArray(input.capabilities)) {
    return { ok: false, error: 'Missing or invalid "capabilities" list.' };
  }

  const profile: ProfileData = {
    name: typeof input.profile.name === 'string' ? input.profile.name : defaults.profile.name,
    role: typeof input.profile.role === 'string' ? input.profile.role : defaults.profile.role,
    location:
      typeof input.profile.location === 'string'
        ? input.profile.location
        : defaults.profile.location,
    email: typeof input.profile.email === 'string' ? input.profile.email : defaults.profile.email,
    phone: typeof input.profile.phone === 'string' ? input.profile.phone : defaults.profile.phone,
    linkedinUrl:
      typeof input.profile.linkedinUrl === 'string'
        ? input.profile.linkedinUrl
        : defaults.profile.linkedinUrl,
    linkedinLabel:
      typeof input.profile.linkedinLabel === 'string'
        ? input.profile.linkedinLabel
        : defaults.profile.linkedinLabel,
    hackerrankUrl:
      typeof input.profile.hackerrankUrl === 'string'
        ? input.profile.hackerrankUrl
        : defaults.profile.hackerrankUrl,
    hackerrankLabel:
      typeof input.profile.hackerrankLabel === 'string'
        ? input.profile.hackerrankLabel
        : defaults.profile.hackerrankLabel,
    headline:
      typeof input.profile.headline === 'string'
        ? input.profile.headline
        : defaults.profile.headline,
    summary:
      typeof input.profile.summary === 'string'
        ? input.profile.summary
        : defaults.profile.summary,
  };

  const validCategories = new Set([
    'Data Platforms',
    'Audit Analytics',
    'Applied AI',
    'Scale Systems',
  ]);

  const engagements: Engagement[] = input.engagements
    .filter(isObjectRecord)
    .map((item, idx) => ({
      id: typeof item.id === 'string' && item.id ? item.id : `engagement-${idx + 1}`,
      index:
        typeof item.index === 'string' && item.index
          ? item.index
          : String(idx + 1).padStart(2, '0'),
      title: typeof item.title === 'string' ? item.title : 'Untitled Engagement',
      organization: typeof item.organization === 'string' ? item.organization : '',
      domain: typeof item.domain === 'string' ? item.domain : '',
      category: (validCategories.has(String(item.category))
        ? item.category
        : 'Data Platforms') as Engagement['category'],
      period: typeof item.period === 'string' ? item.period : '',
      summary: typeof item.summary === 'string' ? item.summary : '',
      description: typeof item.description === 'string' ? item.description : '',
      technologies: Array.isArray(item.technologies)
        ? item.technologies.filter((t): t is string => typeof t === 'string')
        : [],
    }));

  const experience: ExperienceRole[] = input.experience
    .filter(isObjectRecord)
    .map((role, idx) => ({
      id: typeof role.id === 'string' && role.id ? role.id : `role-${idx + 1}`,
      company: typeof role.company === 'string' ? role.company : '',
      location: typeof role.location === 'string' ? role.location : '',
      progression: typeof role.progression === 'string' ? role.progression : '',
      period: typeof role.period === 'string' ? role.period : '',
      highlights: Array.isArray(role.highlights)
        ? role.highlights.filter((h): h is string => typeof h === 'string')
        : [],
    }));

  const education: EducationEntry[] = input.education
    .filter(isObjectRecord)
    .map((edu, idx) => ({
      id: typeof edu.id === 'string' && edu.id ? edu.id : `edu-${idx + 1}`,
      institution: typeof edu.institution === 'string' ? edu.institution : '',
      location: typeof edu.location === 'string' ? edu.location : '',
      credential: typeof edu.credential === 'string' ? edu.credential : '',
      period: typeof edu.period === 'string' ? edu.period : '',
    }));

  const credentials: CredentialEntry[] = input.credentials
    .filter(isObjectRecord)
    .map((cred, idx) => ({
      id: typeof cred.id === 'string' && cred.id ? cred.id : `cred-${idx + 1}`,
      title: typeof cred.title === 'string' ? cred.title : '',
      issuer: typeof cred.issuer === 'string' ? cred.issuer : '',
      type: cred.type === 'Recognition' ? 'Recognition' : 'Certification',
    }));

  const capabilities: CapabilityGroup[] = input.capabilities
    .filter(isObjectRecord)
    .map((cap, idx) => ({
      id: typeof cap.id === 'string' && cap.id ? cap.id : `cap-${idx + 1}`,
      label: typeof cap.label === 'string' ? cap.label : '',
      items: Array.isArray(cap.items)
        ? cap.items.filter((i): i is string => typeof i === 'string')
        : [],
    }));

  const customResumeDataUrl =
    typeof input.customResumeDataUrl === 'string' &&
    input.customResumeDataUrl.startsWith('data:application/pdf;base64,')
      ? input.customResumeDataUrl
      : null;

  const customResumeFileName =
    customResumeDataUrl && typeof input.customResumeFileName === 'string'
      ? input.customResumeFileName
      : customResumeDataUrl
        ? RESUME_DOWNLOAD_NAME
        : null;

  return {
    ok: true,
    content: {
      profile,
      engagements,
      experience,
      education,
      credentials,
      capabilities,
      customResumeDataUrl,
      customResumeFileName,
    },
  };
}

export function parseImportedPortfolioJson(
  raw: string
): { ok: true; content: PortfolioContent } | { ok: false; error: string } {
  try {
    const parsed: unknown = JSON.parse(raw);
    return validatePortfolioContent(parsed);
  } catch {
    return { ok: false, error: 'Could not parse JSON file. Check syntax and try again.' };
  }
}

export const PUBLISHED_CONTENT_FILENAME = 'portfolio-content.json';
export const GITHUB_REPO_STORAGE_KEY = 'ht-portfolio-github-repo';
export const GITHUB_BRANCH_STORAGE_KEY = 'ht-portfolio-github-branch';

export function arePortfolioContentsEqual(
  a: PortfolioContent,
  b: PortfolioContent
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function resolvePublishedContentUrl(baseUrl = '/'): string {
  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  return `${normalizedBase}${PUBLISHED_CONTENT_FILENAME}`;
}

export async function fetchPublishedPortfolioContent(
  baseUrl = '/'
): Promise<PortfolioContent | null> {
  try {
    const response = await fetch(resolvePublishedContentUrl(baseUrl), {
      cache: 'no-store',
    });
    if (!response.ok) {
      return null;
    }
    const text = await response.text();
    const parsed = parseImportedPortfolioJson(text);
    return parsed.ok ? parsed.content : null;
  } catch {
    return null;
  }
}

export function loadLocalDraft(): PortfolioContent | null {
  if (typeof window === 'undefined') {
    return null;
  }
  try {
    const raw = window.localStorage.getItem(PORTFOLIO_STORAGE_KEY);
    if (!raw) {
      return null;
    }
    const result = parseImportedPortfolioJson(raw);
    return result.ok ? result.content : null;
  } catch {
    return null;
  }
}

export function loadPortfolioContent(): PortfolioContent {
  return loadLocalDraft() ?? getDefaultPortfolioContent();
}

export function savePortfolioContent(content: PortfolioContent): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(PORTFOLIO_STORAGE_KEY, JSON.stringify(content));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function clearPortfolioContent(): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.removeItem(PORTFOLIO_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

const REPO_SLUG_PATTERN = /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/;
const BRANCH_PATTERN = /^[A-Za-z0-9._/-]+$/;

export function parseGitHubRepoSlug(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) {
    return null;
  }

  let candidate = trimmed;
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      if (parsed.hostname !== 'github.com' && parsed.hostname !== 'www.github.com') {
        return null;
      }
      const segments = parsed.pathname.split('/').filter(Boolean);
      if (segments.length < 2) {
        return null;
      }
      candidate = `${segments[0]}/${segments[1]}`;
    } catch {
      return null;
    }
  }

  candidate = candidate.replace(/\.git$/i, '').replace(/^\/+|\/+$/g, '');
  if (!REPO_SLUG_PATTERN.test(candidate)) {
    return null;
  }
  return candidate;
}

export function buildGitHubEditContentUrl(
  repoInput: string,
  branch = 'main'
): string | null {
  const slug = parseGitHubRepoSlug(repoInput);
  if (!slug) {
    return null;
  }
  const cleanBranch = branch.trim() || 'main';
  if (!BRANCH_PATTERN.test(cleanBranch) || cleanBranch.includes('..')) {
    return null;
  }
  return `https://github.com/${slug}/edit/${encodeURI(cleanBranch)}/public/${PUBLISHED_CONTENT_FILENAME}`;
}

export function loadSavedGitHubRepo(): string {
  if (typeof window === 'undefined') {
    return '';
  }
  try {
    return window.localStorage.getItem(GITHUB_REPO_STORAGE_KEY) || '';
  } catch {
    return '';
  }
}

export function saveGitHubRepo(value: string): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(GITHUB_REPO_STORAGE_KEY, value);
  } catch {
    // Ignore storage errors
  }
}

export function loadSavedGitHubBranch(): string {
  if (typeof window === 'undefined') {
    return 'main';
  }
  try {
    return window.localStorage.getItem(GITHUB_BRANCH_STORAGE_KEY) || 'main';
  } catch {
    return 'main';
  }
}

export function saveGitHubBranch(value: string): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(GITHUB_BRANCH_STORAGE_KEY, value);
  } catch {
    // Ignore storage errors
  }
}

export function isEditModeLocation(hash: string, search: string): boolean {
  const normalizedHash = hash.trim().toLowerCase();
  if (normalizedHash === '#edit' || normalizedHash === '#/edit') {
    return true;
  }
  const params = new URLSearchParams(search);
  const editParam = params.get('edit');
  return editParam === '1' || editParam === 'true';
}
