import { Finding, Severity } from '../models/finding';

export interface FindingFilter {
  severities: Severity[];
  file: string; // '' means all files
  search: string;
}

export const ALL_SEVERITIES: Severity[] = ['HIGH', 'MEDIUM', 'LOW'];

export const DEFAULT_FILTER: FindingFilter = {
  severities: ALL_SEVERITIES,
  file: '',
  search: '',
};

export function filterFindings(findings: Finding[], filter: FindingFilter): Finding[] {
  const search = filter.search.trim().toLowerCase();

  return findings.filter(
    (f) =>
      filter.severities.includes(f.severity) &&
      (filter.file === '' || f.file === filter.file) &&
      (search === '' ||
        [f.message, f.ruleId, f.ruleName, f.file].some((value) => value.toLowerCase().includes(search))),
  );
}

export function uniqueFiles(findings: Finding[]): string[] {
  return [...new Set(findings.map((f) => f.file))].sort();
}