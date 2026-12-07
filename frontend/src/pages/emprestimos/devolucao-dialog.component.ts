
import { Component, inject } from '@angular/core';

import {
  MAT_DIALOG_DATA,
  MatDialogModule
} from '@angular/material/dialog';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { Emprestimo } from '../../interfaces/emprestimos.interface';

@Component({
  selector: 'app-devolucao-dialog',
  standalone: true,
  imports: [
    MatDialogModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <h2 mat-dialog-title>Confirmar devolução</h2>

    <mat-dialog-content>

      <p>Deseja confirmar a devolução deste livro?</p>

      <p>
        <strong>Livro:</strong>
        {{ data.livro.titulo }}
      </p>

      <p>
        <strong>Usuário:</strong>
        {{ data.usuario.nome }}
      </p>

      <p>
        A quantidade disponível será atualizada automaticamente.
      </p>

    </mat-dialog-content>

    <mat-dialog-actions align="end">

      <button
        mat-stroked-button
        [mat-dialog-close]="false">
        Cancelar
      </button>

      <button
        mat-flat-button
        [mat-dialog-close]="true">

        <mat-icon>check</mat-icon>
        Confirmar devolução

      </button>

    </mat-dialog-actions>
  `
})
export class DevolucaoDialogComponent {

  readonly data = inject<Emprestimo>(MAT_DIALOG_DATA);

}
