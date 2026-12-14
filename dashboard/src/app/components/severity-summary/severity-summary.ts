import { Component, computed, input } from '@angular/core';
import { Finding, Severity } from '../../models/finding';
import { ALL_SEVERITIES } from '../../services/finding-filter';
import { FileSummary, countBySeverity, summarizeByFile } from '../../services/finding-stats';

const LABELS: Record<Severity, string> = { HIGH: 'High', MEDIUM: 'Medium', LOW: 'Low' };

@Component({
  selector: 'app-severity-summary',
  templateUrl: './severity-summary.html',
  styleUrl: './severity-summary.scss',
})
export class SeveritySummary {
  readonly findings = input.required<Finding[]>();

  protected readonly severities = ALL_SEVERITIES;
  protected readonly counts = computed(() => countBySeverity(this.findings()));
  protected readonly fileRows = computed(() => summarizeByFile(this.findings()));
  protected readonly maxTotal = computed(() => Math.max(1, ...this.fileRows().map((r) => r.total)));

  protected label(severity: Severity): string {
    return LABELS[severity];
  }

  protected barWidth(row: FileSummary): string {
    return `calc((100% - 2.5rem) * ${row.total / this.maxTotal()})`;
  }

  protected describe(row: FileSummary): string {
    const parts = this.severities
      .filter((s) => row.counts[s] > 0)
      .map((s) => `${row.counts[s]} ${LABELS[s].toLowerCase()}`);
    return `${row.file}: ${row.total} findings (${parts.join(', ')})`;
  }
}