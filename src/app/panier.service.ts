import { Injectable, signal, computed } from '@angular/core';
import { Produit, CartItem } from './produit.model';

@Injectable({
  providedIn: 'root'
})
export class PanierService {
  items = signal<CartItem[]>([]);
  cartItems = this.items;

  totalItems = computed(() =>
    this.items().reduce((sum, item) => sum + item.quantity, 0)
  );

  totalPrice = computed(() =>
    this.items().reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  );

  addToCart(product: Produit) {
    if (product.stock === 0) return;

    this.items.update(currentItems => {
      const existing = currentItems.find(i => i.product.id === product.id);
      if (existing) {
        return currentItems.map(i =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...currentItems, { product, quantity: 1 }];
    });
  }

  increment(id: number) {
    this.items.update(currentItems =>
      currentItems.map(i =>
        i.product.id === id ? { ...i, quantity: i.quantity + 1 } : i
      )
    );
  }

  decrement(id: number) {
    this.items.update(currentItems =>
      currentItems
        .map(i => i.product.id === id ? { ...i, quantity: i.quantity - 1 } : i)
        .filter(i => i.quantity > 0)
    );
  }

  remove(id: number) {
    this.items.update(currentItems =>
      currentItems.filter(i => i.product.id !== id)
    );
  }

  clear() {
    this.items.set([]);
  }
}
