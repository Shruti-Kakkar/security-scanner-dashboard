import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { Observable, map } from 'rxjs';
import { BanditReport, Finding, ScanReport } from '../models/finding';
import { mapBanditReport } from './bandit-mapper';
import { DEFAULT_FILTER, FindingFilter } from './finding-filter';

@Injectable({ providedIn: 'root' })
export class FindingsService {
  private readonly http = inject(HttpClient);

  /** The loaded scan, shared by every page. `undefined` while loading. */
  readonly report = toSignal(this.loadReport());

  /** Dashboard filter, kept here so it survives visiting a detail page. */
  readonly filter = signal<FindingFilter>(DEFAULT_FILTER);

  loadReport(url = 'data/bandit-results.json'): Observable<ScanReport> {
    return this.http.get<BanditReport>(url).pipe(map(mapBanditReport));
  }

  findingById(id: number): Finding | undefined {
    return this.report()?.findings.find((f) => f.id === id);
  }
}