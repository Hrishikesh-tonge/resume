import type { Engagement, EngagementCategory } from '../data/portfolioData';

export type ThemeMode = 'light' | 'dark';

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

export interface ContactValidationResult {
  isValid: boolean;
  errors: Partial<Record<keyof ContactFormValues, string>>;
}

export function filterEngagements(
  engagements: Engagement[],
  category: EngagementCategory
): Engagement[] {
  if (category === 'All') {
    return engagements;
  }
  return engagements.filter((item) => item.category === category);
}

export function getCategoryCounts(
  engagements: Engagement[],
  categories: EngagementCategory[]
): Record<EngagementCategory, number> {
  const counts = {} as Record<EngagementCategory, number>;
  for (const cat of categories) {
    counts[cat] =
      cat === 'All'
        ? engagements.length
        : engagements.filter((item) => item.category === cat).length;
  }
  return counts;
}

export function reconcileExpandedIds(
  expandedIds: string[],
  visibleEngagements: Engagement[]
): string[] {
  const visibleSet = new Set(visibleEngagements.map((item) => item.id));
  return expandedIds.filter((id) => visibleSet.has(id));
}

export function toggleExpandedId(expandedIds: string[], targetId: string): string[] {
  if (expandedIds.includes(targetId)) {
    return expandedIds.filter((id) => id !== targetId);
  }
  return [...expandedIds, targetId];
}

export function getNextTheme(current: ThemeMode): ThemeMode {
  return current === 'light' ? 'dark' : 'light';
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(
  values: ContactFormValues
): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormValues, string>> = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name.';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please include a short note (at least 10 characters).';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
