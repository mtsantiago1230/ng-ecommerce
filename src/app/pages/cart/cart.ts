import { Component, inject } from '@angular/core';
import { CartService } from '../../core/services/cart';
import { NgFor, NgIf, DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [NgFor, NgIf, DecimalPipe, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {
  private readonly cart = inject(CartService);
  protected readonly items = this.cart.items;
  protected readonly subtotal = this.cart.subtotal;
  protected readonly total = this.cart.total;

  updateQty(id: number, qty: number): void {
    this.cart.updateQuantity(id, qty);
  }

  remove(id: number): void {
    this.cart.remove(id);
  }
}
