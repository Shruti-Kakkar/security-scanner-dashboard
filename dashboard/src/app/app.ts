import { Component, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterOutlet } from '@angular/router';
import { FindingsService } from './services/findings.service';
import { DEFAULT_FILTER, FindingFilter, filterFindings, uniqueFiles } from './services/finding-filter';
import { FindingsTable } from './components/findings-table/findings-table';
import { FilterBar } from './components/filter-bar/filter-bar';
import { SeveritySummary } from './components/severity-summary/severity-summary';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FindingsTable, FilterBar, SeveritySummary, DatePipe],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly findingsService = inject(FindingsService);

  protected readonly report = toSignal(this.findingsService.loadReport());
  protected readonly filter = signal<FindingFilter>(DEFAULT_FILTER);

  private readonly allFindings = computed(() => this.report()?.findings ?? []);
  protected readonly files = computed(() => uniqueFiles(this.allFindings()));
  protected readonly filteredFindings = computed(() => filterFindings(this.allFindings(), this.filter()));
}