import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MailVerifPage } from './mail-verif.page';

const routes: Routes = [
  {
    path: '',
    component: MailVerifPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MailVerifPageRoutingModule {}
