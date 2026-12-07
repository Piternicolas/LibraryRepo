
import { Component } from '@angular/core';

import {
  RouterOutlet,
  RouterLink,
  RouterLinkActive
} from '@angular/router';

import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatSidenavModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatListModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {

  readonly menuItems = [
    {
      label: 'Dashboard',
      icon: 'dashboard',
      route: '/dashboard'
    },
    {
      label: 'Livros',
      icon: 'menu_book',
      route: '/livros'
    },
    {
      label: 'Usuários',
      icon: 'group',
      route: '/usuarios'
    },
    {
      label: 'Empréstimos',
      icon: 'swap_horiz',
      route: '/emprestimos'
    },
    {
      label: 'Relatórios',
      icon: 'assessment',
      route: '/relatorios'
    }
  ];

}
