import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import { CATEGORIES, ENGAGEMENTS } from '../data/portfolioData';
import {
  filterEngagements,
  getCategoryCounts,
  getNextTheme,
  reconcileExpandedIds,
  toggleExpandedId,
  validateContactForm,
} from './portfolioLogic';
import { dataUrlToUint8Array, isValidPdfBytes } from './resumeDownload';
import {
  arePortfolioContentsEqual,
  buildGitHubEditContentUrl,
  getDefaultPortfolioContent,
  isEditModeLocation,
  parseGitHubRepoSlug,
  parseImportedPortfolioJson,
  resolvePublishedContentUrl,
} from './portfolioStore';

test('filterEngagements returns all items for All and subsets per category', () => {
  assert.equal(filterEngagements(ENGAGEMENTS, 'All').length, 7);
  assert.equal(filterEngagements(ENGAGEMENTS, 'Applied AI').length, 1);
  assert.equal(filterEngagements(ENGAGEMENTS, 'Applied AI')[0].id, 'ey-rag-audit-kri');
  assert.equal(filterEngagements(ENGAGEMENTS, 'Audit Analytics').length, 2);
  assert.equal(filterEngagements(ENGAGEMENTS, 'Data Platforms').length, 3);
  assert.equal(filterEngagements(ENGAGEMENTS, 'Scale Systems').length, 1);
});

test('getCategoryCounts totals match individual categories', () => {
  const counts = getCategoryCounts(ENGAGEMENTS, CATEGORIES);
  assert.equal(counts['All'], 7);
  assert.equal(
    counts['Data Platforms'] +
      counts['Audit Analytics'] +
      counts['Applied AI'] +
      counts['Scale Systems'],
    counts['All']
  );
});

test('toggleExpandedId and reconcileExpandedIds manage row disclosure cleanly', () => {
  const afterOpen = toggleExpandedId([], 'ey-pharma-cmc-dbt');
  assert.deepEqual(afterOpen, ['ey-pharma-cmc-dbt']);

  const afterSecond = toggleExpandedId(afterOpen, 'ey-rag-audit-kri');
  assert.deepEqual(afterSecond, ['ey-pharma-cmc-dbt', 'ey-rag-audit-kri']);

  const filtered = filterEngagements(ENGAGEMENTS, 'Applied AI');
  const reconciled = reconcileExpandedIds(afterSecond, filtered);
  assert.deepEqual(reconciled, ['ey-rag-audit-kri']);

  const afterClose = toggleExpandedId(reconciled, 'ey-rag-audit-kri');
  assert.deepEqual(afterClose, []);
});

test('getNextTheme alternates light and dark cleanly', () => {
  assert.equal(getNextTheme('light'), 'dark');
  assert.equal(getNextTheme('dark'), 'light');
});

test('validateContactForm rejects empty or malformed fields and accepts valid input', () => {
  const emptyResult = validateContactForm({ name: '', email: '', message: '' });
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.message);

  const badEmail = validateContactForm({
    name: 'Aarav Mehta',
    email: 'not-an-email',
    message: 'Interested in discussing a Snowflake migration role.',
  });
  assert.equal(badEmail.isValid, false);
  assert.ok(badEmail.errors.email);
  assert.equal(badEmail.errors.name, undefined);

  const valid = validateContactForm({
    name: 'Aarav Mehta',
    email: 'aarav@example.com',
    message: 'Would love to connect regarding a senior data engineering engagement.',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('isValidPdfBytes accepts %PDF- payloads and rejects HTML redirect pages', () => {
  const htmlBytes = new TextEncoder().encode('<!doctype html><html><body>Sign in</body></html>'.repeat(4));
  assert.equal(isValidPdfBytes(htmlBytes), false);

  const validPdfBytes = new TextEncoder().encode('%PDF-1.5\n' + '0'.repeat(120));
  assert.equal(isValidPdfBytes(validPdfBytes), true);

  const b64 = Buffer.from(validPdfBytes).toString('base64');
  const decoded = dataUrlToUint8Array(`data:application/pdf;base64,${b64}`);
  assert.equal(isValidPdfBytes(decoded), true);
  assert.equal(decoded.byteLength, validPdfBytes.byteLength);
});

test('isEditModeLocation detects #edit, #/edit, and ?edit=1 while keeping public URLs clean', () => {
  assert.equal(isEditModeLocation('', ''), false);
  assert.equal(isEditModeLocation('#work', ''), false);
  assert.equal(isEditModeLocation('#edit', ''), true);
  assert.equal(isEditModeLocation('#/edit', ''), true);
  assert.equal(isEditModeLocation('', '?edit=1'), true);
  assert.equal(isEditModeLocation('', '?edit=true'), true);
});

test('parseImportedPortfolioJson round-trips valid content and rejects invalid JSON', () => {
  const defaults = getDefaultPortfolioContent();
  defaults.profile.headline = 'Custom Edited Headline';
  const parsed = parseImportedPortfolioJson(JSON.stringify(defaults));
  assert.equal(parsed.ok, true);
  if (parsed.ok) {
    assert.equal(parsed.content.profile.headline, 'Custom Edited Headline');
    assert.equal(parsed.content.engagements.length, 7);
  }

  const badJson = parseImportedPortfolioJson('{not valid json');
  assert.equal(badJson.ok, false);

  const missingProfile = parseImportedPortfolioJson(JSON.stringify({ engagements: [] }));
  assert.equal(missingProfile.ok, false);
});

test('GitHub published JSON helpers validate repo slugs, build safe URLs, and match public/portfolio-content.json', () => {
  assert.equal(resolvePublishedContentUrl('/'), '/portfolio-content.json');
  assert.equal(resolvePublishedContentUrl('./'), './portfolio-content.json');
  assert.equal(resolvePublishedContentUrl('/portfolio'), '/portfolio/portfolio-content.json');

  assert.equal(parseGitHubRepoSlug('hrishikesh/portfolio'), 'hrishikesh/portfolio');
  assert.equal(
    parseGitHubRepoSlug('https://github.com/hrishikesh/portfolio.git'),
    'hrishikesh/portfolio'
  );
  assert.equal(parseGitHubRepoSlug('javascript:alert(1)'), null);
  assert.equal(parseGitHubRepoSlug('https://evil.example.com/a/b'), null);

  assert.equal(
    buildGitHubEditContentUrl('hrishikesh/portfolio', 'main'),
    'https://github.com/hrishikesh/portfolio/edit/main/public/portfolio-content.json'
  );
  assert.equal(buildGitHubEditContentUrl('hrishikesh/portfolio', '../hack'), null);

  const publicJsonPath = path.resolve(process.cwd(), 'public/portfolio-content.json');
  const raw = fs.readFileSync(publicJsonPath, 'utf-8');
  const parsed = parseImportedPortfolioJson(raw);
  assert.equal(parsed.ok, true);
  if (parsed.ok) {
    assert.equal(arePortfolioContentsEqual(parsed.content, getDefaultPortfolioContent()), true);
  }
});
