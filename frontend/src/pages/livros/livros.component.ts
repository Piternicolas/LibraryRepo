
import {
  Component,
  OnInit,
  ViewChild,
  inject
} from '@angular/core';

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
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressBarModule } from '@angular/material/progress-bar';

import { finalize } from 'rxjs';

import { Livro } from '../../interfaces/livros.interface';
import { LivrosService } from '../../services/livros/livros.service';

@Component({
  selector: 'app-livros',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    MatProgressBarModule
  ],
  templateUrl: './livros.html',
  styleUrl: './livros.scss'
})
export class Livros implements OnInit {

  private readonly service = inject(LivrosService);
  private readonly fb = inject(FormBuilder);
  private readonly snackBar = inject(MatSnackBar);

  loading = false;
  saving = false;
  showForm = false;

  readonly displayedColumns = [
    'id',
    'titulo',
    'autor',
    'ano_publicacao',
    'qtd_total',
    'qtd_disponivel',
    'status'
  ];

  readonly filterColumns = [
    'filter_id',
    'filter_titulo',
    'filter_autor',
    'filter_ano',
    'filter_total',
    'filter_disponivel',
    'filter_status'
  ];

  readonly dataSource = new MatTableDataSource<Livro>([]);

  filters = {
    id: '',
    titulo: '',
    autor: '',
    ano_publicacao: '',
    qtd_total: '',
    qtd_disponivel: '',
    status: ''
  };

  readonly form = this.fb.nonNullable.group({
    titulo: ['', [
      Validators.required,
      Validators.maxLength(100)
    ]],
    autor: ['', [
      Validators.required,
      Validators.maxLength(100)
    ]],
    ano_publicacao: [new Date().getFullYear(), [
      Validators.required,
      Validators.min(1)
    ]],
    qtd_total: [1, [
      Validators.required,
      Validators.min(0)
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
    this.loadLivros();
  }

  loadLivros(): void {
    this.loading = true;

    this.service.findAll()
      .pipe(finalize(() => this.loading = false))
      .subscribe({
        next: livros => {
          this.dataSource.data = livros;
        },
        error: error => {
          this.notifyError(error, 'Erro ao carregar livros.');
        }
      });
  }

  create(): void {

    if (this.form.invalid || this.saving) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving = true;

    this.service.create(this.form.getRawValue())
      .pipe(finalize(() => this.saving = false))
      .subscribe({
        next: () => {
          this.notify('Livro cadastrado com sucesso!');
          this.cancelForm();
          this.loadLivros();
        },
        error: error => {
          this.notifyError(error, 'Erro ao cadastrar livro.');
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

  configureFilters(): void {

    this.dataSource.filterPredicate = (livro, filter) => {

      const filters = JSON.parse(filter) as typeof this.filters;

      const status = livro.qtd_disponivel > 0
        ? 'disponível'
        : 'indisponível';

      return (
        String(livro.id).includes(filters.id) &&

        livro.titulo.toLowerCase()
          .includes(filters.titulo.toLowerCase()) &&

        livro.autor.toLowerCase()
          .includes(filters.autor.toLowerCase()) &&

        String(livro.ano_publicacao)
          .includes(filters.ano_publicacao) &&

        String(livro.qtd_total)
          .includes(filters.qtd_total) &&

        String(livro.qtd_disponivel)
          .includes(filters.qtd_disponivel) &&

        (!filters.status || status === filters.status)
      );
    };

    this.dataSource.sortingDataAccessor = (livro, column) => {

      if (column === 'status') {
        return livro.qtd_disponivel > 0 ? 1 : 0;
      }

      return livro[column as keyof Livro];
    };
  }

  applyFilters(): void {
    this.dataSource.filter = JSON.stringify(this.filters);
    this.dataSource.paginator?.firstPage();
  }

  clearFilters(): void {

    this.filters = {
      id: '',
      titulo: '',
      autor: '',
      ano_publicacao: '',
      qtd_total: '',
      qtd_disponivel: '',
      status: ''
    };

    this.applyFilters();
  }

  get totalTitulos(): number {
    return this.dataSource.data.length;
  }

  get totalExemplares(): number {
    return this.dataSource.data.reduce(
      (total, livro) => total + livro.qtd_total,
      0
    );
  }

  get totalDisponiveis(): number {
    return this.dataSource.data.reduce(
      (total, livro) => total + livro.qtd_disponivel,
      0
    );
  }

  get totalEmprestados(): number {
    return this.totalExemplares - this.totalDisponiveis;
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
