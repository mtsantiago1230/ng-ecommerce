import { Component, OnInit, inject } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductItem, ProductService } from '../../core/services/product';

@Component({
  selector: 'app-product-list',
  imports: [NgFor, RouterLink],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList implements OnInit {
  private readonly products = inject(ProductService);
  protected list: ProductItem[] = [];

  ngOnInit(): void {
    this.products.getAll().subscribe(items => (this.list = items));
  }
}
