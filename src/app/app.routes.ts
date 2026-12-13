import { Routes } from '@angular/router';
import { Cart } from './pages/cart/cart';
import { ProductList } from './pages/product-list/product-list';

export const routes: Routes = [
  { path: '', component: ProductList },
  { path: 'carrito', component: Cart },
];