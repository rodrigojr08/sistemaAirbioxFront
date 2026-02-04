import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RelatorioBancoVigiaPage } from './relatorio-banco-vigia.page';

describe('RelatorioBancoVigiaPage', () => {
  let component: RelatorioBancoVigiaPage;
  let fixture: ComponentFixture<RelatorioBancoVigiaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(RelatorioBancoVigiaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
