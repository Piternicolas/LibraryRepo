
import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Livro, LivroCreate } from '../../interfaces/livros.interface';
import { environment } from '../../environment';

@Injectable({
  providedIn: 'root'
})
export class LivrosService {

  private readonly http = inject(HttpClient);
  private readonly apiUrl = `${environment.apiUrl}/livros`;

  create(data: LivroCreate): Observable<Livro> {
    return this.http.post<Livro>(this.apiUrl, data);
  }

  findAll(
    titulo?: string,
    autor?: string,
    anoPublicacao?: number
  ): Observable<Livro[]> {

    let params = new HttpParams();

    if (titulo) {
      params = params.set('titulo', titulo);
    }

    if (autor) {
      params = params.set('autor', autor);
    }

    if (anoPublicacao !== undefined) {
      params = params.set('ano_publicacao', anoPublicacao);
    }

    return this.http.get<Livro[]>(this.apiUrl, { params });
  }

  findById(id: number): Observable<Livro> {
    return this.http.get<Livro>(`${this.apiUrl}/${id}`);
  }
}
