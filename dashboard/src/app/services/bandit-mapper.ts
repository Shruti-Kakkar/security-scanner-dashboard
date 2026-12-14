import { BanditReport, BanditResult, CodeLine, Finding, ScanReport, Severity } from '../models/finding';

const SEVERITIES: Severity[] = ['HIGH', 'MEDIUM', 'LOW'];

export function mapBanditReport(raw: BanditReport): ScanReport {
  return {
    generatedAt: raw.generated_at,
    findings: raw.results.map((result, index) => mapResult(result, index)),
  };
}

function mapResult(r: BanditResult, index: number): Finding {
  return {
    id: index + 1,
    ruleId: r.test_id,
    ruleName: r.test_name,
    severity: toSeverity(r.issue_severity),
    confidence: toSeverity(r.issue_confidence),
    message: r.issue_text,
    file: r.filename.replace(/\\/g, '/'),
    line: r.line_number,
    code: parseCode(r.code),
    cweId: r.issue_cwe?.id ?? null,
    cweLink: r.issue_cwe?.link ?? null,
    docsLink: r.more_info,
  };
}

export function toSeverity(value: string): Severity {
  const upper = value.toUpperCase() as Severity;
  return SEVERITIES.includes(upper) ? upper : 'LOW';
}

export function parseCode(code: string): CodeLine[] {
  return code
    .split('\n')
    .filter((line) => line.length > 0)
    .map((line) => {
      const match = line.match(/^(\d+) (.*)$/);
      return match ? { number: Number(match[1]), text: match[2] } : { number: 0, text: line };
    });
}