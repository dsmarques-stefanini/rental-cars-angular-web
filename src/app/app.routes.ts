import { Routes } from '@angular/router';
import { LayoutComponent } from './core/layout/layout.component';
import { RentalsComponent } from './feature/rentals/rentals.component';
import { ReportsComponent } from './feature/reports/reports.component';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      {
        path: '',
        redirectTo: 'alugueis',
        pathMatch: 'full',
      },
      {
        path: 'alugueis',
        component: RentalsComponent,
      },
      {
        path: 'relatorios',
        component: ReportsComponent,
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'alugueis',
    pathMatch: 'full',
  },
];