import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NEVER } from 'rxjs';

import { Livros } from './livros.component';
import { LivrosService } from '../../services/livros/livros.service';

describe('Livros', () => {
  let component: Livros;
  let fixture: ComponentFixture<Livros>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Livros],
      providers: [
        { provide: LivrosService, useValue: { findAll: () => NEVER } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Livros);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
