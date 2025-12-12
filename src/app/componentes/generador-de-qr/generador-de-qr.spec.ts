import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeneradorDeQR } from './generador-de-qr';

describe('GeneradorDeQR', () => {
  let component: GeneradorDeQR;
  let fixture: ComponentFixture<GeneradorDeQR>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GeneradorDeQR]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GeneradorDeQR);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
