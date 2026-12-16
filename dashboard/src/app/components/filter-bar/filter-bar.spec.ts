import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DEFAULT_FILTER } from '../../services/finding-filter';
import { FilterBar } from './filter-bar';

describe('FilterBar', () => {
  let fixture: ComponentFixture<FilterBar>;
  let el: HTMLElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({ imports: [FilterBar] });
    fixture = TestBed.createComponent(FilterBar);
    fixture.componentRef.setInput('files', ['app/db.py', 'app/utils.py']);
    fixture.componentRef.setInput('filter', DEFAULT_FILTER);
    await fixture.whenStable();
    el = fixture.nativeElement;
  });

  it('removes a severity when its checkbox is unticked', () => {
    el.querySelector<HTMLInputElement>('input[type="checkbox"]')!.click();
    expect(fixture.componentInstance.filter().severities).toEqual(['MEDIUM', 'LOW']);
  });

  it('lists every file in the dropdown', () => {
    const options = Array.from(el.querySelectorAll('option'), (o) => o.textContent?.trim());
    expect(options).toEqual(['All files', 'app/db.py', 'app/utils.py']);
  });

  it('resets everything with the Reset button', async () => {
    fixture.componentRef.setInput('filter', { severities: ['HIGH'], file: 'app/db.py', search: 'sql' });
    await fixture.whenStable();

    el.querySelector<HTMLButtonElement>('.reset')!.click();
    expect(fixture.componentInstance.filter()).toEqual(DEFAULT_FILTER);
  });
});