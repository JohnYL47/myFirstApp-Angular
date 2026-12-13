import { Injectable, computed, signal } from '@angular/core';
import { Product } from '../models/product';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly _items = signal<CartItem[]>([]);
  readonly items = this._items.asReadonly();

  readonly count = computed(() =>
    this._items().reduce((sum, i) => sum + i.quantity, 0));

  readonly total = computed(() =>
    this._items().reduce((sum, i) => sum + i.quantity * i.product.price, 0));

  add(product: Product) {
    this._items.update(items => {
      const exists = items.some(i => i.product.id === product.id);
      return exists
        ? items.map(i => i.product.id === product.id
            ? { ...i, quantity: i.quantity + 1 } : i)
        : [...items, { product, quantity: 1 }];
    });
  }

  remove(id: number) {
    this._items.update(items => items.filter(i => i.product.id !== id));
  }
}