import { Routes } from '@angular/router';

import { LoginComponent } from './pages/login/login';
import { RegisterComponent } from './pages/register/register';
import { ProductsComponent } from './pages/product/product';
import { AdminLoginComponent } from './pages/admin-login/admin-login';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard';
import { adminGuard } from './admin.guard';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'register',
    pathMatch: 'full'
  },

  {
    path: 'register',
    component: RegisterComponent
  },

  {
    path: 'login',
    component: LoginComponent
  },

  {
    path: 'products',
    component: ProductsComponent
  },

  {
    path: 'admin-login',
    component: AdminLoginComponent
  },

  {
    path: 'admin',
    component: AdminDashboardComponent,
    canActivate: [adminGuard]
  },

  {
    path: 'user-dashboard',
    loadComponent: () => 
      import('./pages/user-dashboard/user-dashboard').then(m => m.UserDashboardComponent )
  }

];