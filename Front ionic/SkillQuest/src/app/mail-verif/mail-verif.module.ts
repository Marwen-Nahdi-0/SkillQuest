import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { MailVerifPageRoutingModule } from './mail-verif-routing.module';

import { MailVerifPage } from './mail-verif.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MailVerifPageRoutingModule
  ],
  declarations: [MailVerifPage]
})
export class MailVerifPageModule {}
