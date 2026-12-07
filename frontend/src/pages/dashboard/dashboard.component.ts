
import {
  Component,
  OnInit,
  inject,
  signal,
  computed
} from '@angular/core';

import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { forkJoin, finalize } from 'rxjs';

import { Livro } from '../../interfaces/livros.interface';
import { Usuario } from '../../interfaces/usuarios.interface';
import { Emprestimo } from '../../interfaces/emprestimos.interface';

import { LivrosService } from '../../services/livros/livros.service';
import { UsuariosService } from '../../services/usuarios/usuarios.service';
import { EmprestimosService } from '../../services/emprestimos/emprestimos.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    DatePipe,
    RouterLink,
    MatIconModule,
    MatButtonModule,
    MatTableModule,
    MatProgressBarModule,
    MatSnackBarModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {

  private readonly livrosService = inject(LivrosService);
  private readonly usuariosService = inject(UsuariosService);
  private readonly emprestimosService = inject(EmprestimosService);
  private readonly snackBar = inject(MatSnackBar);

  readonly loading = signal(false);
  readonly error = signal(false);

  readonly livros = signal<Livro[]>([]);
  readonly usuarios = signal<Usuario[]>([]);
  readonly emprestimos = signal<Emprestimo[]>([]);

  readonly displayedColumns = [
    'livro',
    'usuario',
    'data_emprestimo',
    'status'
  ];

  readonly totalTitulos = computed(() =>
    this.livros().length
  );

  readonly totalExemplares = computed(() =>
    this.livros().reduce(
      (total, livro) => total + livro.qtd_total,
      0
    )
  );

  readonly totalDisponiveis = computed(() =>
    this.livros().reduce(
      (total, livro) => total + livro.qtd_disponivel,
      0
    )
  );

  readonly totalEmprestados = computed(() =>
    this.totalExemplares() - this.totalDisponiveis()
  );

  readonly totalUsuarios = computed(() =>
    this.usuarios().length
  );

  readonly totalEmprestimos = computed(() =>
    this.emprestimos().length
  );

  readonly totalAtivos = computed(() =>
    this.emprestimos().filter(
      emprestimo => !emprestimo.data_devolucao
    ).length
  );

  readonly totalDevolvidos = computed(() =>
    this.emprestimos().filter(
      emprestimo => !!emprestimo.data_devolucao
    ).length
  );

  readonly percentualDisponivel = computed(() => {

    if (this.totalExemplares() === 0) {
      return 0;
    }

    return Math.round(
      this.totalDisponiveis() /
      this.totalExemplares() * 100
    );
  });

  readonly percentualEmprestado = computed(() => {

    if (this.totalExemplares() === 0) {
      return 0;
    }

    return 100 - this.percentualDisponivel();
  });

  readonly emprestimosRecentes = computed(() =>

    [...this.emprestimos()]
      .sort((a, b) =>
        new Date(b.data_emprestimo).getTime() -
        new Date(a.data_emprestimo).getTime()
      )
      .slice(0, 5)
  );

  readonly cards = computed(() => [
    {
      label: 'Títulos cadastrados',
      value: this.totalTitulos(),
      icon: 'menu_book',
      color: 'blue',
      route: '/livros'
    },
    {
      label: 'Total de exemplares',
      value: this.totalExemplares(),
      icon: 'library_books',
      color: 'purple',
      route: '/livros'
    },
    {
      label: 'Exemplares disponíveis',
      value: this.totalDisponiveis(),
      icon: 'check_circle',
      color: 'green',
      route: '/livros'
    },
    {
      label: 'Exemplares emprestados',
      value: this.totalEmprestados(),
      icon: 'swap_horiz',
      color: 'orange',
      route: '/emprestimos'
    },
    {
      label: 'Usuários cadastrados',
      value: this.totalUsuarios(),
      icon: 'group',
      color: 'blue',
      route: '/usuarios'
    },
    {
      label: 'Empréstimos ativos',
      value: this.totalAtivos(),
      icon: 'schedule',
      color: 'orange',
      route: '/emprestimos'
    }
  ]);

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {

    if (this.loading()) {
      return;
    }

    this.loading.set(true);
    this.error.set(false);

    forkJoin({
      livros: this.livrosService.findAll(),
      usuarios: this.usuariosService.findAll(),
      emprestimos: this.emprestimosService.findAll()
    })
      .pipe(
        finalize(() => this.loading.set(false))
      )
      .subscribe({
        next: ({ livros, usuarios, emprestimos }) => {

          this.livros.set(livros);
          this.usuarios.set(usuarios);
          this.emprestimos.set(emprestimos);
        },
        error: () => {

          this.error.set(true);

          this.snackBar.open(
            'Erro ao carregar o dashboard.',
            'Fechar',
            {
              duration: 4000,
              horizontalPosition: 'right',
              verticalPosition: 'top'
            }
          );
        }
      });
  }
}
