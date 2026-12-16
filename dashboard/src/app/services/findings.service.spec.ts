import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { BanditReport } from '../models/finding';
import { FindingsService } from './findings.service';

const raw: BanditReport = {
  generated_at: '2026-12-12T10:00:00Z',
  results: [
    {
      filename: 'app\\db.py',
      line_number: 15,
      issue_severity: 'MEDIUM',
      issue_confidence: 'LOW',
      issue_text: 'Possible SQL injection vector through string-based query construction.',
      issue_cwe: { id: 89, link: 'https://cwe.mitre.org/data/definitions/89.html' },
      test_id: 'B608',
      test_name: 'hardcoded_sql_expressions',
      code: '15     query = f"SELECT * FROM users WHERE name = \'{username}\'"\n',
      more_info: 'https://bandit.readthedocs.io/',
    },
  ],
};

describe('FindingsService', () => {
  let service: FindingsService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(FindingsService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    http.verify();
  });

  it('is empty until the scan file has loaded', () => {
    expect(service.report()).toBeUndefined();
    http.expectOne('data/bandit-results.json').flush(raw);
  });

  it('loads and maps the scan file', () => {
    http.expectOne('data/bandit-results.json').flush(raw);

    expect(service.report()?.findings).toHaveLength(1);
    expect(service.report()?.findings[0].file).toBe('app/db.py');
  });

  it('finds a finding by its ID', () => {
    http.expectOne('data/bandit-results.json').flush(raw);

    expect(service.findingById(1)?.ruleId).toBe('B608');
    expect(service.findingById(99)).toBeUndefined();
  });
});