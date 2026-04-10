import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Unit2 } from './unit2';

describe('Unit2', () => {
  let component: Unit2;
  let fixture: ComponentFixture<Unit2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Unit2],
    }).compileComponents();

    fixture = TestBed.createComponent(Unit2);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
