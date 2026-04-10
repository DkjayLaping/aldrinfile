import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Unit5 } from './unit5';

describe('Unit5', () => {
  let component: Unit5;
  let fixture: ComponentFixture<Unit5>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Unit5],
    }).compileComponents();

    fixture = TestBed.createComponent(Unit5);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
