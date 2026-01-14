import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MailVerifPage } from './mail-verif.page';

describe('MailVerifPage', () => {
  let component: MailVerifPage;
  let fixture: ComponentFixture<MailVerifPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MailVerifPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
