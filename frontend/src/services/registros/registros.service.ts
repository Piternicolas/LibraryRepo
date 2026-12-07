
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Livro } from '../../interfaces/livros.interface';
import { Usuario } from '../../interfaces/usuarios.interface';
import { Emprestimo } from '../../interfaces/emprestimos.interface';

import { environment } from '../../environment';

@Injectable({
  providedIn: 'root'
})
export class RegistrosService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl = `${environment.apiUrl}/registros`;

  findAvailableBooks(): Observable<Livro[]> {

    return this.http.get<Livro[]>(
      `${this.apiUrl}/livros-disponiveis`
    );
  }

  findBorrowedBooks(): Observable<Emprestimo[]> {

    return this.http.get<Emprestimo[]>(
      `${this.apiUrl}/livros-emprestados`
    );
  }

  findUsers(): Observable<Usuario[]> {

    return this.http.get<Usuario[]>(
      `${this.apiUrl}/usuarios`
    );
  }
}
