import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { makeFinding } from '../../testing/make-finding';
import { FindingsTable } from './findings-table';

describe('FindingsTable', () => {
  let fixture: ComponentFixture<FindingsTable>;
  let el: HTMLElement;

  const findings = [
    makeFinding({ id: 1, severity: 'LOW', line: 30 }),
    makeFinding({ id: 2, severity: 'HIGH', line: 10 }),
    makeFinding({ id: 3, severity: 'MEDIUM', line: 20 }),
  ];

  /** Text of one column, top to bottom. */
  const column = (index: number) =>
    Array.from(el.querySelectorAll('tbody tr'), (row) => row.querySelectorAll('td')[index]?.textContent?.trim());

  const clickHeader = async (label: string) => {
    const buttons = Array.from(el.querySelectorAll<HTMLButtonElement>('th button'));
    buttons.find((b) => b.textContent?.includes(label))!.click();
    await fixture.whenStable();
  };

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [FindingsTable],
      providers: [provideRouter([])],
    });
    fixture = TestBed.createComponent(FindingsTable);
    fixture.componentRef.setInput('findings', findings);
    await fixture.whenStable();
    el = fixture.nativeElement;
  });

  it('shows one row per finding, highest severity first', () => {
    expect(column(0)).toEqual(['HIGH', 'MEDIUM', 'LOW']);
  });

  it('sorts by line when the header is clicked, and reverses on a second click', async () => {
    await clickHeader('Line');
    expect(column(4)).toEqual(['10', '20', '30']);

    await clickHeader('Line');
    expect(column(4)).toEqual(['30', '20', '10']);
  });

  it('links each finding to its detail page', () => {
    const firstLink = el.querySelector<HTMLAnchorElement>('tbody a')!;
    expect(firstLink.getAttribute('href')).toBe('/finding/2');
  });

  it('shows a message when there are no findings', async () => {
    fixture.componentRef.setInput('findings', []);
    await fixture.whenStable();
    expect(el.textContent).toContain('No findings match');
  });
});