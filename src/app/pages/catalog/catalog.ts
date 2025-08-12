import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ProductCard } from '../../shared/components/product-card/product-card';
import { ProductItem, ProductService } from '../../core/services/product';

@Component({
  selector: 'app-catalog',
  imports: [FormsModule, ProductCard],
  templateUrl: './catalog.html',
  styleUrl: './catalog.css'
})
export class Catalog implements OnInit {
  private readonly productService = inject(ProductService);

  protected readonly query = signal('');
  protected readonly products = signal<ProductItem[]>([]);
  protected readonly filtered = computed(() => {
    const q = this.query().toLowerCase().trim();
    if (!q) return this.products();
    return this.products().filter(p =>
      p.title.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    );
  });

  ngOnInit(): void {
    this.productService.getAll().subscribe(items => this.products.set(items));
  }
}
