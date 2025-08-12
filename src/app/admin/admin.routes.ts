import { Routes } from '@angular/router';
import { AdminLayout } from './admin-layout/admin-layout';
import { ProductList } from './product-list/product-list';
import { ProductForm } from './product-form/product-form';
import { canActivateAdmin } from '../core/guards/admin.guard';

export const ADMIN_ROUTES: Routes = [
  // login separado para no compartir layout
  { path: 'login', loadComponent: () => import('./login/login').then(m => m.AdminLogin) },
  {
    path: '',
    component: AdminLayout,
    canActivate: [canActivateAdmin],
    children: [
      { path: '', redirectTo: 'products', pathMatch: 'full' },
      { path: 'products', component: ProductList },
      { path: 'products/new', component: ProductForm },
      { path: 'products/:id', component: ProductForm },
    ],
  },
];
