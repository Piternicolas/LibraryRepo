
import {
  Component,
  OnInit,
  ViewChild,
  inject
} from '@angular/core';

import { DatePipe } from '@angular/common';

import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';

import { finalize, forkJoin } from 'rxjs';

import { Livro } from '../../interfaces/livros.interface';
import { Usuario } from '../../interfaces/usuarios.interface';
import { Emprestimo } from '../../interfaces/emprestimos.interface';

import { LivrosService } from '../../services/livros/livros.service';
import { UsuariosService } from '../../services/usuarios/usuarios.service';
import { EmprestimosService } from '../../services/emprestimos/emprestimos.service';

import { DevolucaoDialogComponent } from './devolucao-dialog.component';

@Component({
  selector: 'app-emprestimos',
  standalone: true,
  imports: [
    DatePipe,
    FormsModule,
    ReactiveFormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatProgressBarModule,
    MatDialogModule
  ],
  templateUrl: './emprestimos.component.html',
  styleUrl: './emprestimos.component.scss'
})
export class EmprestimosComponent implements OnInit {

  private readonly service = inject(EmprestimosService);
  private readonly livrosService = inject(LivrosService);
  private readonly usuariosService = inject(UsuariosService);

  private readonly fb = inject(FormBuilder);
  private readonly snackBar = inject(MatSnackBar);
  private readonly dialog = inject(MatDialog);

  loading = false;
  saving = false;
  showForm = false;

  devolvendoId: number | null = null;

  livros: Livro[] = [];
  usuarios: Usuario[] = [];

  readonly displayedColumns = [
    'id',
    'livro',
    'usuario',
    'data_emprestimo',
    'data_devolucao',
    'status',
    'acoes'
  ];

  readonly filterColumns = [
    'filter_id',
    'filter_livro',
    'filter_usuario',
    'filter_emprestimo',
    'filter_devolucao',
    'filter_status',
    'filter_acoes'
  ];

  readonly dataSource = new MatTableDataSource<Emprestimo>([]);

  filters = {
    id: '',
    livro: '',
    usuario: '',
    data_emprestimo: '',
    data_devolucao: '',
    status: ''
  };

  readonly form = this.fb.nonNullable.group({
    livro_id: [0, [
      Validators.required,
      Validators.min(1)
    ]],
    usuario_id: [0, [
      Validators.required,
      Validators.min(1)
    ]]
  });

  @ViewChild(MatPaginator)
  set paginator(paginator: MatPaginator) {
    this.dataSource.paginator = paginator;
  }

  @ViewChild(MatSort)
  set sort(sort: MatSort) {
    this.dataSource.sort = sort;
  }

  ngOnInit(): void {
    this.configureFilters();
    this.loadData();
  }

  loadData(): void {

    this.loading = true;

    forkJoin({
      emprestimos: this.service.findAll(),
      livros: this.livrosService.findAll(),
      usuarios: this.usuariosService.findAll()
    })
      .pipe(finalize(() => this.loading = false))
      .subscribe({
        next: ({ emprestimos, livros, usuarios }) => {

          this.dataSource.data = emprestimos;

          this.livros = livros.filter(
            livro => livro.qtd_disponivel > 0
          );

          this.usuarios = usuarios;

          const livroSelecionado = this.form.controls.livro_id.value;

          if (!this.livros.some(livro => livro.id === livroSelecionado)) {
            this.form.controls.livro_id.setValue(0);
          }
        },
        error: error => {
          this.notifyError(error, 'Erro ao carregar dados.');
        }
      });
  }

  create(): void {

    if (this.form.invalid || this.saving || this.loading) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving = true;

    this.service.create(this.form.getRawValue())
      .pipe(finalize(() => this.saving = false))
      .subscribe({
        next: () => {

          this.notify('Empréstimo realizado com sucesso!');

          this.cancelForm();
          this.loadData();
        },
        error: error => {
          this.notifyError(error, 'Erro ao realizar empréstimo.');
          this.loadData();
        }
      });
  }

  confirmDevolucao(emprestimo: Emprestimo): void {

    if (emprestimo.data_devolucao || this.devolvendoId !== null) {
      return;
    }

    const dialogRef = this.dialog.open(
      DevolucaoDialogComponent,
      {
        width: '450px',
        data: emprestimo
      }
    );

    dialogRef.afterClosed().subscribe(confirmed => {

      if (confirmed === true) {
        this.devolver(emprestimo.id);
      }

    });
  }

  devolver(id: number): void {

    if (this.devolvendoId !== null) {
      return;
    }

    this.devolvendoId = id;

    this.service.devolver(id)
      .pipe(finalize(() => this.devolvendoId = null))
      .subscribe({
        next: () => {

          this.notify('Livro devolvido com sucesso!');

          this.loadData();
        },
        error: error => {
          this.notifyError(error, 'Erro ao devolver livro.');
          this.loadData();
        }
      });
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  cancelForm(): void {
    this.form.reset();
    this.showForm = false;
  }

  private formatDate(value: string | null): string {

    if (!value) {
      return '';
    }

    return new Date(value).toLocaleDateString('pt-BR');
  }

  configureFilters(): void {

    this.dataSource.filterPredicate = (emprestimo, filter) => {

      const filters = JSON.parse(filter) as typeof this.filters;

      const status = emprestimo.data_devolucao
        ? 'devolvido'
        : 'ativo';

      return (
        String(emprestimo.id)
          .includes(filters.id) &&

        emprestimo.livro.titulo.toLowerCase()
          .includes(filters.livro.toLowerCase()) &&

        `${emprestimo.usuario.nome} ${emprestimo.usuario.id_numero}`
          .toLowerCase()
          .includes(filters.usuario.toLowerCase()) &&

        this.formatDate(emprestimo.data_emprestimo)
          .includes(filters.data_emprestimo) &&

        this.formatDate(emprestimo.data_devolucao)
          .includes(filters.data_devolucao) &&

        (!filters.status || status === filters.status)
      );
    };

    this.dataSource.sortingDataAccessor = (emprestimo, column) => {

      switch (column) {

        case 'id':
          return emprestimo.id;

        case 'livro':
          return emprestimo.livro.titulo.toLowerCase();

        case 'usuario':
          return emprestimo.usuario.nome.toLowerCase();

        case 'data_emprestimo':
          return new Date(emprestimo.data_emprestimo).getTime();

        case 'data_devolucao':
          return emprestimo.data_devolucao
            ? new Date(emprestimo.data_devolucao).getTime()
            : 0;

        case 'status':
          return emprestimo.data_devolucao ? 1 : 0;

        default:
          return '';
      }
    };
  }

  applyFilters(): void {

    this.dataSource.filter = JSON.stringify(this.filters);

    this.dataSource.paginator?.firstPage();
  }

  clearFilters(): void {

    this.filters = {
      id: '',
      livro: '',
      usuario: '',
      data_emprestimo: '',
      data_devolucao: '',
      status: ''
    };

    this.applyFilters();
  }

  get totalEmprestimos(): number {
    return this.dataSource.data.length;
  }

  get totalAtivos(): number {

    return this.dataSource.data.filter(
      emprestimo => !emprestimo.data_devolucao
    ).length;
  }

  get totalDevolvidos(): number {

    return this.dataSource.data.filter(
      emprestimo => emprestimo.data_devolucao !== null
    ).length;
  }

  private notify(message: string): void {

    this.snackBar.open(message, 'Fechar', {
      duration: 4000,
      horizontalPosition: 'right',
      verticalPosition: 'top'
    });
  }

  private notifyError(error: any, fallback: string): void {

    const detail = error?.error?.detail;

    this.notify(
      typeof detail === 'string' ? detail : fallback
    );
  }
}
