import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { provideRouter } from '@angular/router';
import { FindingsService } from '../../services/findings.service';
import { makeFinding } from '../../testing/make-finding';
import { FindingDetail } from './finding-detail';

const finding = makeFinding({
  id: 7,
  line: 15,
  code: [
    { number: 14, text: 'cmd = f"ping {host}"' },
    { number: 15, text: 'subprocess.call(cmd, shell=True)' },
    { number: 16, text: '' },
  ],
});

const fakeService = {
  report: signal({ generatedAt: '2026-12-12T10:00:00Z', findings: [finding] }),
  findingById: (id: number) => (id === finding.id ? finding : undefined),
};

async function renderDetail(id: string): Promise<HTMLElement> {
  TestBed.configureTestingModule({
    imports: [FindingDetail],
    providers: [provideRouter([]), { provide: FindingsService, useValue: fakeService }],
  });
  const fixture = TestBed.createComponent(FindingDetail);
  fixture.componentRef.setInput('id', id);
  await fixture.whenStable();
  return fixture.nativeElement;
}

describe('FindingDetail', () => {
  it('highlights exactly the vulnerable line', async () => {
    const el = await renderDetail('7');
    const highlighted = el.querySelectorAll('.code-line.highlight');

    expect(highlighted).toHaveLength(1);
    expect(highlighted[0].textContent).toContain('15');
    expect(highlighted[0].textContent).toContain('subprocess.call(cmd, shell=True)');
  });

  it('shows fix advice for the rule', async () => {
    const el = await renderDetail('7');
    expect(el.textContent).toContain('drop shell=True');
  });

  it('shows a message for an unknown ID', async () => {
    const el = await renderDetail('999');
    expect(el.textContent).toContain('No finding with ID 999');
  });
});