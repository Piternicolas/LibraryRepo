import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';

import { RegistrosService } from './registros.service';
import { environment } from '../../environment';

describe('RegistrosService', () => {
  let service: RegistrosService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(RegistrosService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('loads available books', () => {
    service.findAvailableBooks().subscribe();

    const request = httpTestingController.expectOne(
      `${environment.apiUrl}/registros/livros-disponiveis`,
    );
    expect(request.request.method).toBe('GET');
    request.flush([]);
  });

  it('loads borrowed books', () => {
    service.findBorrowedBooks().subscribe();

    const request = httpTestingController.expectOne(
      `${environment.apiUrl}/registros/livros-emprestados`,
    );
    expect(request.request.method).toBe('GET');
    request.flush([]);
  });

  it('loads users', () => {
    service.findUsers().subscribe();

    const request = httpTestingController.expectOne(
      `${environment.apiUrl}/registros/usuarios`,
    );
    expect(request.request.method).toBe('GET');
    request.flush([]);
  });
});