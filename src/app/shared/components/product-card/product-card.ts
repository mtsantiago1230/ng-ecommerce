import { Component, Input, inject } from '@angular/core';
import { CartService } from '../../../core/services/cart';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-product-card',
  imports: [NgOptimizedImage, RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})
export class ProductCard {
  @Input() id!: number;
  @Input() title!: string;
  @Input() price!: number;
  @Input() image!: string;

  private readonly cart = inject(CartService);

  addToCart(): void {
    this.cart.add({ id: this.id, title: this.title, price: this.price, image: this.image });
  }
}
