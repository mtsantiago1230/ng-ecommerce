import { Component, inject } from '@angular/core';
import { CartService } from '../../core/services/cart';
import { NgIf } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-checkout',
  imports: [NgIf, ReactiveFormsModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class Checkout {
  private readonly fb = inject(FormBuilder);
  private readonly cart = inject(CartService);

  protected readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    address: ['', [Validators.required, Validators.minLength(5)]],
  });

  protected processing = false;
  protected success = false;

  submit(): void {
    if (this.form.invalid || !this.cart.items().length) return;
    this.processing = true;
    // Simulación de Stripe Checkout (sandbox): esperar y limpiar carrito
    setTimeout(() => {
      this.cart.clear();
      this.processing = false;
      this.success = true;
    }, 1200);
  }
}
