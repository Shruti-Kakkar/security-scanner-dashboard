import { Finding } from '../models/finding';
import { makeFinding } from '../testing/make-finding';
import { DEFAULT_FILTER, filterFindings, uniqueFiles } from './finding-filter';

const findings = [
  makeFinding({ id: 1, severity: 'HIGH', file: 'app/utils.py', message: 'subprocess call with shell=True' }),
  makeFinding({ id: 2, severity: 'MEDIUM', file: 'app/db.py', ruleId: 'B608', message: 'Possible SQL injection' }),
  makeFinding({ id: 3, severity: 'LOW', file: 'app/db.py', ruleId: 'B105', message: 'Possible hardcoded password' }),
];

const ids = (list: Finding[]) => list.map((f) => f.id);

describe('filterFindings', () => {
  it('returns everything with the default filter', () => {
    expect(ids(filterFindings(findings, DEFAULT_FILTER))).toEqual([1, 2, 3]);
  });

   it('filters by severity', () => {
    expect(ids(filterFindings(findings, { ...DEFAULT_FILTER, severities: ['HIGH', 'LOW'] }))).toEqual([1, 3]);
  });

  it('filters by file', () => {
    expect(ids(filterFindings(findings, { ...DEFAULT_FILTER, file: 'app/db.py' }))).toEqual([2, 3]);
  });

  it('searches message and rule ID, ignoring case and extra spaces', () => {
    expect(ids(filterFindings(findings, { ...DEFAULT_FILTER, search: '  SQL ' }))).toEqual([2]);
    expect(ids(filterFindings(findings, { ...DEFAULT_FILTER, search: 'b105' }))).toEqual([3]);
  });

  it('combines all criteria', () => {
    const filter = { severities: ['MEDIUM', 'LOW'] as Finding['severity'][], file: 'app/db.py', search: 'password' };
    expect(ids(filterFindings(findings, filter))).toEqual([3]);
  });
});

describe('uniqueFiles', () => {
  it('returns each file once, sorted alphabetically', () => {
    expect(uniqueFiles(findings)).toEqual(['app/db.py', 'app/utils.py']);
  });
});