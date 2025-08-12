import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductItem, ProductService } from '../../core/services/product';
import { NgIf, NgOptimizedImage } from '@angular/common';
import { CartService } from '../../core/services/cart';

@Component({
  selector: 'app-product-detail',
  imports: [NgIf, NgOptimizedImage],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css'
})
export class ProductDetail implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly products = inject(ProductService);
  private readonly cart = inject(CartService);

  protected product?: ProductItem;

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.products.getById(id).subscribe(p => (this.product = p));
    }
  }

  addToCart(): void {
    if (!this.product) return;
    this.cart.add({ id: this.product.id, title: this.product.title, price: this.product.price, image: this.product.image });
  }
}
