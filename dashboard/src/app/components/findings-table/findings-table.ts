import { Component, computed, input, signal } from '@angular/core';
import { Finding, Severity } from '../../models/finding';
import { RouterLink } from '@angular/router';

type SortColumn = 'severity' | 'confidence' | 'ruleId' | 'file' | 'line';
type SortDirection = 'asc' | 'desc';

const SEVERITY_RANK: Record<Severity, number> = { HIGH: 3, MEDIUM: 2, LOW: 1 };

@Component({
  selector: 'app-findings-table',
  imports: [RouterLink],
  templateUrl: './findings-table.html',
  styleUrl: './findings-table.scss',
})
export class FindingsTable {
  readonly findings = input.required<Finding[]>();

  protected readonly columns: { key: SortColumn; label: string }[] = [
    { key: 'severity', label: 'Severity' },
    { key: 'confidence', label: 'Confidence' },
    { key: 'ruleId', label: 'Rule' },
    { key: 'file', label: 'File' },
    { key: 'line', label: 'Line' },
  ];

  protected readonly sortColumn = signal<SortColumn>('severity');
  protected readonly sortDirection = signal<SortDirection>('desc');

  protected readonly sortedFindings = computed(() => {
    const column = this.sortColumn();
    const factor = this.sortDirection() === 'asc' ? 1 : -1;
    return [...this.findings()].sort((a, b) => compareBy(a, b, column) * factor);
  });

  protected sortBy(column: SortColumn): void {
    if (this.sortColumn() === column) {
      this.sortDirection.update((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      this.sortColumn.set(column);
      this.sortDirection.set(column === 'severity' || column === 'confidence' ? 'desc' : 'asc');
    }
  }

  protected ariaSort(column: SortColumn): string {
    if (this.sortColumn() !== column) return 'none';
    return this.sortDirection() === 'asc' ? 'ascending' : 'descending';
  }
}

function compareBy(a: Finding, b: Finding, column: SortColumn): number {
  switch (column) {
    case 'severity':
    case 'confidence':
      return SEVERITY_RANK[a[column]] - SEVERITY_RANK[b[column]];
    case 'line':
      return a.line - b.line;
    default:
      return a[column].localeCompare(b[column]);
  }
}