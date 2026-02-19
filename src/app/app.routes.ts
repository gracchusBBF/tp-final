import { Routes, Router } from '@angular/router';
import { inject } from '@angular/core';

import { Register } from './components/register/register';
import { Login } from './components/login/login';
import { Profil } from './components/profil/profil';
import { Auth } from './services/auth';

export const routes: Routes = [
  { path: '', component: Register },
  { path: 'login', component: Login },
  {
    path: 'profil',
    component: Profil,
    canActivate: [
      () => {
        const auth = inject(Auth);
        const router = inject(Router);

        return auth.isConnected() ? true : router.parseUrl('/login');
      },
    ],
  },
];
