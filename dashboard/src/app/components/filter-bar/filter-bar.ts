import { Component, input, model } from '@angular/core';
import { Severity } from '../../models/finding';
import { ALL_SEVERITIES, DEFAULT_FILTER, FindingFilter } from '../../services/finding-filter';

@Component({
  selector: 'app-filter-bar',
  templateUrl: './filter-bar.html',
  styleUrl: './filter-bar.scss',
})
export class FilterBar {
  readonly files = input.required<string[]>();
  readonly filter = model.required<FindingFilter>();

  protected readonly severities = ALL_SEVERITIES;

  protected toggleSeverity(severity: Severity, checked: boolean): void {
    this.filter.update((f) => ({
      ...f,
      severities: checked ? [...f.severities, severity] : f.severities.filter((s) => s !== severity),
    }));
  }

  protected setFile(file: string): void {
    this.filter.update((f) => ({ ...f, file }));
  }

  protected setSearch(search: string): void {
    this.filter.update((f) => ({ ...f, search }));
  }

  protected reset(): void {
    this.filter.set(DEFAULT_FILTER);
  }
}