import { Routes } from '@angular/router';
import { MainPage } from './pages/principal/main.page';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    component: MainPage,
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('./pages/principal/sistemas/dashboard/dashboard.page')
            .then(m => m.DashboardPage),
        canMatch: [authGuard],
        data: { title: 'Página Principal' },
      },
      {
        path: 'sistemas/register',
        loadComponent: () =>
          import('./pages/principal/sistemas/register/register.page')
            .then(m => m.RegisterPage),
        canMatch: [authGuard],
        data: { title: 'Registrar Usuários' },
      },
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' }
    ],
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.page').then(m => m.LoginPage),
  },
  // ✅ apenas um catch-all no final
  { path: '**', redirectTo: 'login' },
];