import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({ providedIn: 'root' })
export class ProductService {
  readonly products: Product[] = [
    { id: 1, name: 'Mochila', price: 45, image: 'https://picsum.photos/seed/mochila/500' },
    { id: 2, name: 'Reloj', price: 80, image: 'https://picsum.photos/seed/reloj/500' },
    { id: 3, name: 'Audífonos', price: 60, image: 'https://images.unsplash.com/photo-1592921870789-04563d55041c?auto=format&fit=crop&q=80&w=1160' },
  ];
}