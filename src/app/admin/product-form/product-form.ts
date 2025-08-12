import { Component, OnInit, inject } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { NgIf } from '@angular/common';
import { ProductItem, ProductService } from '../../core/services/product';

@Component({
  selector: 'app-product-form',
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css'
})
export class ProductForm implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly products = inject(ProductService);

  protected id?: number;
  protected loading = false;

  protected readonly form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    price: [0, [Validators.required, Validators.min(0)]],
    image: ['', [Validators.required]],
    category: ['', [Validators.required]],
    description: ['', [Validators.required, Validators.minLength(10)]],
  });

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.id = Number(id);
      this.loading = true;
      this.products.getById(this.id).subscribe(p => {
        this.form.patchValue({
          title: p.title,
          price: p.price,
          image: p.image,
          category: p.category,
          description: p.description,
        });
        this.loading = false;
      });
    }
  }

  save(): void {
    if (this.form.invalid) return;
    // Mock CRUD: solo navegación
    this.router.navigate(['/admin/products']);
  }
}
