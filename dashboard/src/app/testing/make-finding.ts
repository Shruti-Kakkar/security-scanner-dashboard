import { Finding } from '../models/finding';

/** Builds a valid Finding for tests. Override only the fields a test cares about. */
export function makeFinding(overrides: Partial<Finding> = {}): Finding {
  return {
    id: 1,
    ruleId: 'B602',
    ruleName: 'subprocess_popen_with_shell_equals_true',
    severity: 'HIGH',
    confidence: 'HIGH',
    message: 'subprocess call with shell=True identified',
    file: 'app/utils.py',
    line: 15,
    code: [{ number: 15, text: '    subprocess.call(cmd, shell=True)' }],
    cweId: 78,
    cweLink: 'https://cwe.mitre.org/data/definitions/78.html',
    docsLink: 'https://bandit.readthedocs.io/',
    ...overrides,
  };
}