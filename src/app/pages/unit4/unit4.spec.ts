import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Unit4 } from './unit4';

describe('Unit4', () => {
  let component: Unit4;
  let fixture: ComponentFixture<Unit4>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Unit4],
    }).compileComponents();

    fixture = TestBed.createComponent(Unit4);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
