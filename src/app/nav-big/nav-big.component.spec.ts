import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavBigComponent } from './nav-big.component';

describe('NavBigComponent', () => {
  let component: NavBigComponent;
  let fixture: ComponentFixture<NavBigComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [NavBigComponent]
    });
    fixture = TestBed.createComponent(NavBigComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
