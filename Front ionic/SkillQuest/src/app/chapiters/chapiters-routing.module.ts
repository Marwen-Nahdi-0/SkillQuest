import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ChapitersPage } from './chapiters.page';

const routes: Routes = [
  {
    path: '',
    component: ChapitersPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ChapitersPageRoutingModule {}
