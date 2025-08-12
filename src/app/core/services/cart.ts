import { Injectable, signal, computed } from '@angular/core';

export interface CartItem {
  id: number;
  title: string;
  price: number;
  image: string;
  quantity: number;
}

const STORAGE_KEY = 'ng_ecommerce_cart_v1';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly itemsSignal = signal<CartItem[]>(this.loadFromStorage());

  readonly items = this.itemsSignal.asReadonly();
  readonly subtotal = computed(() => this.itemsSignal().reduce((acc, i) => acc + i.price * i.quantity, 0));
  readonly total = this.subtotal; // impuestos no aplicados, simple

  add(item: Omit<CartItem, 'quantity'>, quantity = 1): void {
    const items = [...this.itemsSignal()];
    const idx = items.findIndex(i => i.id === item.id);
    if (idx >= 0) {
      items[idx] = { ...items[idx], quantity: items[idx].quantity + quantity };
    } else {
      items.push({ ...item, quantity });
    }
    this.itemsSignal.set(items);
    this.saveToStorage();
  }

  updateQuantity(id: number, quantity: number): void {
    const items = this.itemsSignal().map(i => (i.id === id ? { ...i, quantity } : i)).filter(i => i.quantity > 0);
    this.itemsSignal.set(items);
    this.saveToStorage();
  }

  remove(id: number): void {
    const items = this.itemsSignal().filter(i => i.id !== id);
    this.itemsSignal.set(items);
    this.saveToStorage();
  }

  clear(): void {
    this.itemsSignal.set([]);
    this.saveToStorage();
  }

  private loadFromStorage(): CartItem[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  }

  private saveToStorage(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.itemsSignal()));
    } catch {
      // ignore
    }
  }
}
