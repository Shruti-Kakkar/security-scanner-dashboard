import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { BanditReport, ScanReport } from '../models/finding';
import { mapBanditReport } from './bandit-mapper';

@Injectable({ providedIn: 'root' })
export class FindingsService {
  private readonly http = inject(HttpClient);

  loadReport(url = 'data/bandit-results.json'): Observable<ScanReport> {
    return this.http.get<BanditReport>(url).pipe(map(mapBanditReport));
  }
}