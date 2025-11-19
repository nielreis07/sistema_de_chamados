import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Votos } from './votos';

describe('Votos', () => {
  let component: Votos;
  let fixture: ComponentFixture<Votos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Votos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Votos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
