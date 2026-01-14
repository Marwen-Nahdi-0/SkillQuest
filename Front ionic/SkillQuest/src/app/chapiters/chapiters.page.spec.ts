import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChapitersPage } from './chapiters.page';

describe('ChapitersPage', () => {
  let component: ChapitersPage;
  let fixture: ComponentFixture<ChapitersPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ChapitersPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
