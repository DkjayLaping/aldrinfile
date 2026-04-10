import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Unit3 } from './unit3';

describe('Unit3', () => {
  let component: Unit3;
  let fixture: ComponentFixture<Unit3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Unit3],
    }).compileComponents();

    fixture = TestBed.createComponent(Unit3);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
