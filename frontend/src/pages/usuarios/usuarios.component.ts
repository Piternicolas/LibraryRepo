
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

import { Usuario } from '../../interfaces/usuarios.interface';
import { UsuariosService } from '../../services/usuarios/usuarios.service';

@Component({
  selector: 'app-usuarios',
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
  templateUrl: './usuarios.component.html',
  styleUrl: './usuarios.component.scss'
})
export class UsuariosComponent implements OnInit {

  private readonly service = inject(UsuariosService);
  private readonly fb = inject(FormBuilder);
  private readonly snackBar = inject(MatSnackBar);

  loading = false;
  saving = false;
  showForm = false;

  readonly displayedColumns = [
    'id',
    'id_numero',
    'nome',
    'contato'
  ];

  readonly filterColumns = [
    'filter_id',
    'filter_matricula',
    'filter_nome',
    'filter_contato'
  ];

  readonly dataSource = new MatTableDataSource<Usuario>([]);

  filters = {
    id: '',
    id_numero: '',
    nome: '',
    contato: ''
  };

  readonly form = this.fb.nonNullable.group({
    nome: ['', [
      Validators.required,
      Validators.maxLength(255),
      Validators.pattern(/\S/)
    ]],
    contato: ['', [
      Validators.required,
      Validators.maxLength(150),
      Validators.pattern(/\S/)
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
    this.loadUsuarios();
  }

  loadUsuarios(): void {

    this.loading = true;

    this.service.findAll()
      .pipe(finalize(() => this.loading = false))
      .subscribe({
        next: usuarios => {
          this.dataSource.data = usuarios;
        },
        error: error => {
          this.notifyError(error, 'Erro ao carregar usuários.');
        }
      });
  }

  create(): void {

    if (this.form.invalid || this.saving) {
      this.form.markAllAsTouched();
      return;
    }

    this.saving = true;

    const data = this.form.getRawValue();

    this.service.create({
      nome: data.nome.trim(),
      contato: data.contato.trim()
    })
      .pipe(finalize(() => this.saving = false))
      .subscribe({
        next: usuario => {

          this.notify(
            `Usuário cadastrado! Matrícula: ${usuario.id_numero}`
          );

          this.cancelForm();
          this.loadUsuarios();
        },
        error: error => {
          this.notifyError(error, 'Erro ao cadastrar usuário.');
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

    this.dataSource.filterPredicate = (usuario, filter) => {

      const filters = JSON.parse(filter) as typeof this.filters;

      return (
        String(usuario.id)
          .includes(filters.id) &&

        usuario.id_numero.toLowerCase()
          .includes(filters.id_numero.toLowerCase()) &&

        usuario.nome.toLowerCase()
          .includes(filters.nome.toLowerCase()) &&

        usuario.contato.toLowerCase()
          .includes(filters.contato.toLowerCase())
      );
    };
  }

  applyFilters(): void {
    this.dataSource.filter = JSON.stringify(this.filters);
    this.dataSource.paginator?.firstPage();
  }

  clearFilters(): void {

    this.filters = {
      id: '',
      id_numero: '',
      nome: '',
      contato: ''
    };

    this.applyFilters();
  }

  get totalUsuarios(): number {
    return this.dataSource.data.length;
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
