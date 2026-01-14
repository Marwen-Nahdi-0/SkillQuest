import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'home',
    loadChildren: () => import('./home/home.module').then( m => m.HomePageModule)
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  },
  {
    path: 'signin',
    loadChildren: () => import('./sign-in/sign-in.module').then( m => m.SignInPageModule),
  },
  {
    path: 'signup',
    loadChildren: () => import('./sign-up/sign-up.module').then( m => m.SignUpPageModule)
  },
  {
    path: 'chapiters',
    loadChildren: () => import('./chapiters/chapiters.module').then( m => m.ChapitersPageModule)
  },
  {
    path: 'mail',
    loadChildren: () => import('./mail-verif/mail-verif.module').then( m => m.MailVerifPageModule)
  },
  {
    path: 'user',
    loadChildren: () => import('./user-profil/user-profil.module').then( m => m.UserProfilPageModule)
  },
  {
    path: 'quizz',
    loadChildren: () => import('./quizz/quizz.module').then( m => m.QuizzPageModule)
  },
  {
    path: 'resultat',
    loadChildren: () => import('./resultat/resultat.module').then( m => m.ResultatPageModule)
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
