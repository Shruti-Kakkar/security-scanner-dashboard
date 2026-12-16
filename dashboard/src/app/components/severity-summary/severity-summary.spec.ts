import { ComponentFixture, TestBed } from '@angular/core/testing';
import { makeFinding } from '../../testing/make-finding';
import { SeveritySummary } from './severity-summary';

describe('SeveritySummary', () => {
  let fixture: ComponentFixture<SeveritySummary>;
  let el: HTMLElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [SeveritySummary] });
    fixture = TestBed.createComponent(SeveritySummary);
    fixture.componentRef.setInput('findings', [
      makeFinding({ severity: 'HIGH', file: 'a.py' }),
      makeFinding({ severity: 'HIGH', file: 'b.py' }),
      makeFinding({ severity: 'LOW', file: 'b.py' }),
    ]);
    await fixture.whenStable();
    el = fixture.nativeElement;
  });

  it('shows the total and the count per severity', () => {
    const values = Array.from(el.querySelectorAll('.tile-value'), (v) => v.textContent?.trim());
    expect(values).toEqual(['3', '2', '0', '1']);
  });

  it('draws one bar per file with an accessible description', () => {
    const bars = el.querySelectorAll('.bar');
    expect(bars).toHaveLength(2);
    expect(bars[0].getAttribute('aria-label')).toBe('b.py: 2 findings (1 high, 1 low)');
  });
});