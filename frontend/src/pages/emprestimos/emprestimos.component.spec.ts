import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NEVER } from 'rxjs';

import { EmprestimosComponent } from './emprestimos.component';
import { EmprestimosService } from '../../services/emprestimos/emprestimos.service';
import { LivrosService } from '../../services/livros/livros.service';
import { UsuariosService } from '../../services/usuarios/usuarios.service';

describe('EmprestimosComponent', () => {
  let component: EmprestimosComponent;
  let fixture: ComponentFixture<EmprestimosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EmprestimosComponent],
      providers: [
        { provide: EmprestimosService, useValue: { findAll: () => NEVER } },
        { provide: LivrosService, useValue: { findAll: () => NEVER } },
        { provide: UsuariosService, useValue: { findAll: () => NEVER } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(EmprestimosComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
