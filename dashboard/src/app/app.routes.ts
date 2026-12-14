import { Routes } from '@angular/router';
import { DashboardPage } from './pages/dashboard-page/dashboard-page';

export const routes: Routes = [
  { path: '', component: DashboardPage, title: 'Security scan results' },
  {
    path: 'finding/:id',
    loadComponent: () => import('./pages/finding-detail/finding-detail').then((m) => m.FindingDetail),
    title: 'Finding details',
  },
  { path: '**', redirectTo: '' },
];