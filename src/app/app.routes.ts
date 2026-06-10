import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
  path: 'register',
  loadComponent: () =>
    import('./register/register.page')
      .then(m => m.RegisterPage)
},
  {
  path: 'profile',
    loadComponent: () => import('./profile/profile.page').then( m => m.ProfilePage)
},
  {
  path: 'forum',
    loadComponent: () => import('./forum/forum.page').then( m => m.ForumPage)
  },
];
