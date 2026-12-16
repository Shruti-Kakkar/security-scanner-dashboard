import { BanditReport } from '../models/finding';
import { mapBanditReport, parseCode, toSeverity } from './bandit-mapper';

const raw: BanditReport = {
  generated_at: '2026-12-12T10:00:00Z',
  results: [
    {
      filename: 'insecure-demo-app\\utils.py',
      line_number: 15,
      issue_severity: 'HIGH',
      issue_confidence: 'MEDIUM',
      issue_text: 'subprocess call with shell=True identified, security issue.',
      issue_cwe: { id: 78, link: 'https://cwe.mitre.org/data/definitions/78.html' },
      test_id: 'B602',
      test_name: 'subprocess_popen_with_shell_equals_true',
      code: '14     cmd = f"ping -c 1 {hostname}"\n15     return subprocess.call(cmd, shell=True)\n',
      more_info: 'https://bandit.readthedocs.io/en/latest/plugins/b602.html',
    },
  ],
};

describe('mapBanditReport', () => {
  it('maps Bandit fields to a Finding', () => {
    const report = mapBanditReport(raw);

    expect(report.generatedAt).toBe('2026-12-12T10:00:00Z');
    expect(report.findings).toHaveLength(1);
    expect(report.findings[0]).toMatchObject({
      id: 1,
      ruleId: 'B602',
      severity: 'HIGH',
      confidence: 'MEDIUM',
      line: 15,
      cweId: 78,
    });
  });

  it('normalizes Windows paths to forward slashes', () => {
    expect(mapBanditReport(raw).findings[0].file).toBe('insecure-demo-app/utils.py');
  });

  it('uses null when a finding has no CWE', () => {
    const withoutCwe = { ...raw.results[0], issue_cwe: undefined };
    const finding = mapBanditReport({ ...raw, results: [withoutCwe] }).findings[0];

    expect(finding.cweId).toBeNull();
    expect(finding.cweLink).toBeNull();
  });
});

describe('parseCode', () => {
  it('splits the snippet into numbered lines and keeps indentation', () => {
    expect(parseCode('14     cmd = 1\n15     run(cmd)\n')).toEqual([
      { number: 14, text: '    cmd = 1' },
      { number: 15, text: '    run(cmd)' },
    ]);
  });

  it('keeps empty source lines', () => {
    expect(parseCode('16 \n')).toEqual([{ number: 16, text: '' }]);
  });
});

describe('toSeverity', () => {
  it('accepts known values in any letter case', () => {
    expect(toSeverity('medium')).toBe('MEDIUM');
  });

  it('falls back to LOW for unknown values', () => {
    expect(toSeverity('UNDEFINED')).toBe('LOW');
  });
});