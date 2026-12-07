
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full'
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('../pages/dashboard/dashboard.component')
        .then(m => m.DashboardComponent)
  },
  {
    path: 'livros',
    loadComponent: () =>
      import('../pages/livros/livros.component')
        .then(m => m.Livros)
  },
  {
    path: 'usuarios',
    loadComponent: () =>
      import('../pages/usuarios/usuarios.component')
        .then(m => m.UsuariosComponent)
  },
  {
    path: 'emprestimos',
    loadComponent: () =>
      import('../pages/emprestimos/emprestimos.component')
        .then(m => m.EmprestimosComponent)
  },
  {
    path: 'registros',
    loadComponent: () =>
      import('../pages/registros/registros.component')
        .then(m => m.RegistrosComponent)
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
