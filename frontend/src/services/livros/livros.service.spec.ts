import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';

import { LivrosService } from './livros.service';
import { environment } from '../../environment';

describe('LivrosService', () => {
  let service: LivrosService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(LivrosService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('creates a book', () => {
    const data = {
      titulo: 'Dom Casmurro',
      autor: 'Machado de Assis',
      ano_publicacao: 1899,
      qtd_total: 2,
    };

    service.create(data).subscribe();

    const request = httpTestingController.expectOne(`${environment.apiUrl}/livros`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(data);
    request.flush({});
  });

  it('includes only supplied filters when listing books', () => {
    service.findAll('Dom', undefined, 1899).subscribe();

    const request = httpTestingController.expectOne(
      `${environment.apiUrl}/livros?titulo=Dom&ano_publicacao=1899`,
    );
    expect(request.request.method).toBe('GET');
    request.flush([]);
  });

  it('finds a book by id', () => {
    service.findById(7).subscribe();

    const request = httpTestingController.expectOne(
      `${environment.apiUrl}/livros/7`,
    );
    expect(request.request.method).toBe('GET');
    request.flush({});
  });
});
