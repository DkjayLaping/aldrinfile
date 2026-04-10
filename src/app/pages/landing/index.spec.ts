import { ComponentFixture, TestBed } from '@angular/core/testing';

import { index } from '.';

describe('Landing', () => {
  let component: index;
  let fixture: ComponentFixture<index>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [index],
    }).compileComponents();

    fixture = TestBed.createComponent(index);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
