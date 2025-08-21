import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FnotfoundComponent } from './fnotfound.component';

describe('FnotfoundComponent', () => {
  let component: FnotfoundComponent;
  let fixture: ComponentFixture<FnotfoundComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FnotfoundComponent]
    });
    fixture = TestBed.createComponent(FnotfoundComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
