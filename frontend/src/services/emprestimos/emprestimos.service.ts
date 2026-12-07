
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  Emprestimo,
  EmprestimoCreate
} from '../../interfaces/emprestimos.interface';

import { environment } from '../../environment';

@Injectable({
  providedIn: 'root'
})
export class EmprestimosService {

  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/emprestimos`;

  create(data: EmprestimoCreate): Observable<Emprestimo> {
    return this.http.post<Emprestimo>(this.apiUrl, data);
  }

  findAll(
    usuarioId?: number,
    livroId?: number,
    ativo?: boolean
  ): Observable<Emprestimo[]> {

    let params = new HttpParams();

    if (usuarioId !== undefined) {
      params = params.set('usuario_id', usuarioId);
    }

    if (livroId !== undefined) {
      params = params.set('livro_id', livroId);
    }

    if (ativo !== undefined) {
      params = params.set('ativo', ativo);
    }

    return this.http.get<Emprestimo[]>(this.apiUrl, { params });
  }

  findById(id: number): Observable<Emprestimo> {
    return this.http.get<Emprestimo>(`${this.apiUrl}/${id}`);
  }

  devolver(id: number): Observable<Emprestimo> {
    return this.http.patch<Emprestimo>(
      `${this.apiUrl}/${id}/devolucao`,
      null
    );
  }
}
