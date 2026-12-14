import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FindingsService } from '../../services/findings.service';
import { fixAdviceFor } from '../../services/fix-advice';

@Component({
  selector: 'app-finding-detail',
  imports: [RouterLink],
  templateUrl: './finding-detail.html',
  styleUrl: './finding-detail.scss',
})
export class FindingDetail {
  private readonly findingsService = inject(FindingsService);

  /** Filled from the URL (/finding/:id) thanks to withComponentInputBinding(). */
  readonly id = input.required<string>();

  protected readonly loaded = computed(() => this.findingsService.report() !== undefined);
  protected readonly finding = computed(() => this.findingsService.findingById(Number(this.id())));
  protected readonly advice = computed(() => {
    const f = this.finding();
    return f ? fixAdviceFor(f.ruleId) : null;
  });
}