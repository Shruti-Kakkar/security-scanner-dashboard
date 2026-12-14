import { Finding, Severity } from '../models/finding';

export type SeverityCounts = Record<Severity, number>;

export interface FileSummary {
  file: string;
  counts: SeverityCounts;
  total: number;
}

export function countBySeverity(findings: Finding[]): SeverityCounts {
  const counts: SeverityCounts = { HIGH: 0, MEDIUM: 0, LOW: 0 };
  for (const f of findings) {
    counts[f.severity]++;
  }
  return counts;
}

export function summarizeByFile(findings: Finding[]): FileSummary[] {
  const byFile = new Map<string, Finding[]>();
  for (const f of findings) {
    byFile.set(f.file, [...(byFile.get(f.file) ?? []), f]);
  }

  return [...byFile]
    .map(([file, list]) => ({ file, counts: countBySeverity(list), total: list.length }))
    .sort((a, b) => b.total - a.total || a.file.localeCompare(b.file));
}