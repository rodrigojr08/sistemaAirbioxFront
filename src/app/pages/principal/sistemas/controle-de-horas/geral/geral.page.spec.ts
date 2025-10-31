import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GeralPage } from './geral.page';

describe('GeralPage', () => {
  let component: GeralPage;
  let fixture: ComponentFixture<GeralPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(GeralPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
