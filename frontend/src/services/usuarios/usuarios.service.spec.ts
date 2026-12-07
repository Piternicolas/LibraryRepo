import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';

import { UsuariosService } from './usuarios.service';
import { environment } from '../../environment';

describe('UsuariosService', () => {
  let service: UsuariosService;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(UsuariosService);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('creates a user', () => {
    const data = { nome: 'Ana Silva', contato: 'ana@example.com' };

    service.create(data).subscribe();

    const request = httpTestingController.expectOne(`${environment.apiUrl}/usuarios`);
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(data);
    request.flush({});
  });

  it('loads all users', () => {
    service.findAll().subscribe();

    const request = httpTestingController.expectOne(`${environment.apiUrl}/usuarios`);
    expect(request.request.method).toBe('GET');
    request.flush([]);
  });

  it('finds a user by id', () => {
    service.findById(4).subscribe();

    const request = httpTestingController.expectOne(
      `${environment.apiUrl}/usuarios/4`,
    );
    expect(request.request.method).toBe('GET');
    request.flush({});
  });

  it('encodes the user registration number in the path', () => {
    service.findByIdNumero('A/12 3').subscribe();

    const request = httpTestingController.expectOne(
      `${environment.apiUrl}/usuarios/matricula/A%2F12%203`,
    );
    expect(request.request.method).toBe('GET');
    request.flush({});
  });
});