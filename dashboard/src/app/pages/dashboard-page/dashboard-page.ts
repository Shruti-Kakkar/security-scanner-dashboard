import { Component, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FindingsService } from '../../services/findings.service';
import { filterFindings, uniqueFiles } from '../../services/finding-filter';
import { FilterBar } from '../../components/filter-bar/filter-bar';
import { SeveritySummary } from '../../components/severity-summary/severity-summary';
import { FindingsTable } from '../../components/findings-table/findings-table';

@Component({
  selector: 'app-dashboard-page',
  imports: [FilterBar, SeveritySummary, FindingsTable, DatePipe],
  templateUrl: './dashboard-page.html',
  styleUrl: './dashboard-page.scss',
})
export class DashboardPage {
  private readonly findingsService = inject(FindingsService);

  protected readonly report = this.findingsService.report;
  protected readonly filter = this.findingsService.filter;

  private readonly allFindings = computed(() => this.report()?.findings ?? []);
  protected readonly files = computed(() => uniqueFiles(this.allFindings()));
  protected readonly filteredFindings = computed(() => filterFindings(this.allFindings(), this.filter()));
}