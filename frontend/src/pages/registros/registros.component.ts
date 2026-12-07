
import {
  Component,
  OnInit,
  ViewChild,
  inject,
  signal
} from '@angular/core';

import { DatePipe } from '@angular/common';

import { MatTabsModule } from '@angular/material/tabs';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

import { forkJoin, finalize } from 'rxjs';

import { Livro } from '../../interfaces/livros.interface';
import { Usuario } from '../../interfaces/usuarios.interface';
import { Emprestimo } from '../../interfaces/emprestimos.interface';

import { RegistrosService } from '../../services/registros/registros.service';

@Component({
  selector: 'app-registros',
  standalone: true,
  imports: [
    DatePipe,
    MatTabsModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatFormFieldModule,
    MatProgressBarModule,
    MatSnackBarModule
  ],
  templateUrl: './registros.component.html',
  styleUrl: './registros.component.scss'
})
export class RegistrosComponent implements OnInit {

  private readonly service = inject(RegistrosService);
  private readonly snackBar = inject(MatSnackBar);

  readonly loading = signal(false);
  readonly error = signal(false);
  readonly selectedTab = signal(0);

  readonly livrosDataSource =
    new MatTableDataSource<Livro>([]);

  readonly emprestimosDataSource =
    new MatTableDataSource<Emprestimo>([]);

  readonly usuariosDataSource =
    new MatTableDataSource<Usuario>([]);

  readonly livrosColumns = [
    'id',
    'titulo',
    'autor',
    'ano_publicacao',
    'qtd_total',
    'qtd_disponivel'
  ];

  readonly emprestimosColumns = [
    'id',
    'livro',
    'usuario',
    'matricula',
    'data_emprestimo'
  ];

  readonly usuariosColumns = [
    'id',
    'id_numero',
    'nome',
    'contato'
  ];

  @ViewChild('livrosPaginator')
  set livrosPaginator(paginator: MatPaginator) {
    this.livrosDataSource.paginator = paginator;
  }

  @ViewChild('emprestimosPaginator')
  set emprestimosPaginator(paginator: MatPaginator) {
    this.emprestimosDataSource.paginator = paginator;
  }

  @ViewChild('usuariosPaginator')
  set usuariosPaginator(paginator: MatPaginator) {
    this.usuariosDataSource.paginator = paginator;
  }

  @ViewChild('livrosSort')
  set livrosSort(sort: MatSort) {
    this.livrosDataSource.sort = sort;
  }

  @ViewChild('emprestimosSort')
  set emprestimosSort(sort: MatSort) {
    this.emprestimosDataSource.sort = sort;
  }

  @ViewChild('usuariosSort')
  set usuariosSort(sort: MatSort) {
    this.usuariosDataSource.sort = sort;
  }

  ngOnInit(): void {

    this.configureFilters();
    this.loadRelatorios();
  }

  loadRelatorios(): void {

    if (this.loading()) {
      return;
    }

    this.loading.set(true);
    this.error.set(false);

    forkJoin({
      livros: this.service.findAvailableBooks(),
      emprestimos: this.service.findBorrowedBooks(),
      usuarios: this.service.findUsers()
    })
      .pipe(
        finalize(() => this.loading.set(false))
      )
      .subscribe({
        next: ({ livros, emprestimos, usuarios }) => {

          this.livrosDataSource.data = livros;
          this.emprestimosDataSource.data = emprestimos;
          this.usuariosDataSource.data = usuarios;
        },
        error: () => {

          this.error.set(true);

          this.notify('Erro ao carregar relatórios.');
        }
      });
  }

  private configureFilters(): void {

    this.emprestimosDataSource.filterPredicate =
      (emprestimo, filter) => {

        const value = `
          ${emprestimo.id}
          ${emprestimo.livro.titulo}
          ${emprestimo.livro.autor}
          ${emprestimo.usuario.nome}
          ${emprestimo.usuario.id_numero}
          ${this.formatDate(emprestimo.data_emprestimo)}
        `;

        return value.toLowerCase().includes(filter);
      };

    this.emprestimosDataSource.sortingDataAccessor =
      (emprestimo, column) => {

        switch (column) {

          case 'id':
            return emprestimo.id;

          case 'livro':
            return emprestimo.livro.titulo.toLowerCase();

          case 'usuario':
            return emprestimo.usuario.nome.toLowerCase();

          case 'matricula':
            return emprestimo.usuario.id_numero;

          case 'data_emprestimo':
            return new Date(
              emprestimo.data_emprestimo
            ).getTime();

          default:
            return '';
        }
      };
  }

  applyFilter(
    event: Event,
    type: 'livros' | 'emprestimos' | 'usuarios'
  ): void {

    const value = (event.target as HTMLInputElement)
      .value
      .trim()
      .toLowerCase();

    switch (type) {

      case 'livros':

        this.livrosDataSource.filter = value;
        this.livrosDataSource.paginator?.firstPage();

        break;

      case 'emprestimos':

        this.emprestimosDataSource.filter = value;
        this.emprestimosDataSource.paginator?.firstPage();

        break;

      case 'usuarios':

        this.usuariosDataSource.filter = value;
        this.usuariosDataSource.paginator?.firstPage();

        break;
    }
  }

  exportCSV(): void {

    switch (this.selectedTab()) {

      case 0:

        this.downloadCSV(
          'livros-disponiveis',
          [
            'ID',
            'Título',
            'Autor',
            'Ano',
            'Quantidade total',
            'Quantidade disponível'
          ],
          this.livrosDataSource.filteredData.map(livro => [
            livro.id,
            livro.titulo,
            livro.autor,
            livro.ano_publicacao,
            livro.qtd_total,
            livro.qtd_disponivel
          ])
        );

        break;

      case 1:

        this.downloadCSV(
          'livros-emprestados',
          [
            'ID',
            'Livro',
            'Usuário',
            'Matrícula',
            'Data do empréstimo'
          ],
          this.emprestimosDataSource.filteredData.map(
            emprestimo => [
              emprestimo.id,
              emprestimo.livro.titulo,
              emprestimo.usuario.nome,
              emprestimo.usuario.id_numero,
              this.formatDate(emprestimo.data_emprestimo)
            ]
          )
        );

        break;

      case 2:

        this.downloadCSV(
          'usuarios-cadastrados',
          [
            'ID',
            'Matrícula',
            'Nome',
            'Contato'
          ],
          this.usuariosDataSource.filteredData.map(
            usuario => [
              usuario.id,
              usuario.id_numero,
              usuario.nome,
              usuario.contato
            ]
          )
        );

        break;
    }
  }

  private downloadCSV(
    filename: string,
    headers: string[],
    rows: (string | number)[][]
  ): void {

    if (rows.length === 0) {

      this.notify('Nenhum registro para exportar.');

      return;
    }

    const escapeValue = (value: string | number): string => {

      let text = String(value);

      // Evita interpretação de fórmulas em planilhas.
      if (
        typeof value === 'string' &&
        /^[\s]*[=+\-@]|^[\t\r\n]/.test(text)
      ) {
        text = "'" + text;
      }

      return `"${text.replace(/"/g, '""')}"`;
    };

    const csv = [
      headers.map(escapeValue).join(';'),
      ...rows.map(
        row => row.map(escapeValue).join(';')
      )
    ].join('\r\n');

    const blob = new Blob(
      ['\uFEFF', csv],
      {
        type: 'text/csv;charset=utf-8;'
      }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');

    link.href = url;
    link.download = `${filename}.csv`;

    document.body.appendChild(link);

    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);

    this.notify('Relatório exportado com sucesso!');
  }

  printReport(): void {

    window.print();
  }

  private formatDate(value: string): string {

    return new Date(value).toLocaleString('pt-BR');
  }

  private notify(message: string): void {

    this.snackBar.open(message, 'Fechar', {
      duration: 4000,
      horizontalPosition: 'right',
      verticalPosition: 'top'
    });
  }
}
