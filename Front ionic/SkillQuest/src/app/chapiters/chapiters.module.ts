import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ChapitersPageRoutingModule } from './chapiters-routing.module';

import { ChapitersPage } from './chapiters.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ChapitersPageRoutingModule
  ],
  declarations: [ChapitersPage]
})
export class ChapitersPageModule {}
