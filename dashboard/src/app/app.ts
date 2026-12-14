import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterOutlet } from '@angular/router';
import { FindingsService } from './services/findings.service';
import { FindingsTable } from './components/findings-table/findings-table';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FindingsTable, DatePipe],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly findingsService = inject(FindingsService);
  protected readonly report = toSignal(this.findingsService.loadReport());
}