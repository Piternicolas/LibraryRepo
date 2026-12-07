import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';

import { EmprestimosService } from './emprestimos.service';
import { environment } from '../../environment';

describe('EmprestimosService', () => {
  let service: EmprestimosService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(EmprestimosService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('creates a loan', () => {
    const data = { livro_id: 3, usuario_id: 8 };

    service.create(data).subscribe();

    const request = httpTestingController.expectOne(
      `${environment.apiUrl}/emprestimos`,
    );
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(data);
    request.flush({});
  });

  it('includes supplied filters when listing loans', () => {
    service.findAll(8, 3, false).subscribe();

    const request = httpTestingController.expectOne(
      `${environment.apiUrl}/emprestimos?usuario_id=8&livro_id=3&ativo=false`,
    );
    expect(request.request.method).toBe('GET');
    request.flush([]);
  });

  it('finds a loan by id', () => {
    service.findById(12).subscribe();

    const request = httpTestingController.expectOne(
      `${environment.apiUrl}/emprestimos/12`,
    );
    expect(request.request.method).toBe('GET');
    request.flush({});
  });

  it('sends a PATCH request to return a loan', () => {
    service.devolver(12).subscribe();

    const request = httpTestingController.expectOne(
      `${environment.apiUrl}/emprestimos/12/devolucao`,
    );
    expect(request.request.method).toBe('PATCH');
    expect(request.request.body).toBeNull();
    request.flush({});
  });
});