import { makeFinding } from '../testing/make-finding';
import { countBySeverity, summarizeByFile } from './finding-stats';

describe('countBySeverity', () => {
  it('counts each severity and reports 0 for missing ones', () => {
    const counts = countBySeverity([
      makeFinding({ severity: 'HIGH' }),
      makeFinding({ severity: 'HIGH' }),
      makeFinding({ severity: 'LOW' }),
    ]);

    expect(counts).toEqual({ HIGH: 2, MEDIUM: 0, LOW: 1 });
  });
});

describe('summarizeByFile', () => {
  it('groups findings by file, most findings first', () => {
    const summary = summarizeByFile([
      makeFinding({ file: 'a.py', severity: 'LOW' }),
      makeFinding({ file: 'b.py', severity: 'HIGH' }),
      makeFinding({ file: 'b.py', severity: 'MEDIUM' }),
    ]);

    expect(summary).toEqual([
      { file: 'b.py', total: 2, counts: { HIGH: 1, MEDIUM: 1, LOW: 0 } },
      { file: 'a.py', total: 1, counts: { HIGH: 0, MEDIUM: 0, LOW: 1 } },
    ]);
  });

  it('returns an empty list when there are no findings', () => {
    expect(summarizeByFile([])).toEqual([]);
  });
});