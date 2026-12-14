// Raw shape of Bandit's JSON output (only the fields we use)
export interface BanditReport {
  generated_at: string;
  results: BanditResult[];
}

export interface BanditResult {
  filename: string;
  line_number: number;
  issue_severity: string;
  issue_confidence: string;
  issue_text: string;
  issue_cwe?: { id: number; link: string };
  test_id: string;
  test_name: string;
  code: string;
  more_info: string;
}

// Our own clean model, used everywhere in the UI
export type Severity = 'HIGH' | 'MEDIUM' | 'LOW';

export interface CodeLine {
  number: number;
  text: string;
}

export interface Finding {
  id: number;
  ruleId: string;
  ruleName: string;
  severity: Severity;
  confidence: Severity;
  message: string;
  file: string;
  line: number;
  code: CodeLine[];
  cweId: number | null;
  cweLink: string | null;
  docsLink: string;
}

export interface ScanReport {
  generatedAt: string;
  findings: Finding[];
}