import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of } from 'rxjs';

export interface ProductItem {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
}

const MOCK_PRODUCTS: ProductItem[] = [
  { id: 1, title: 'Camisa básica', price: 19.99, description: 'Camisa clásica 100% algodón', category: 'clothes', image: 'https://via.placeholder.com/400x400.png?text=Camisa' },
  { id: 2, title: 'Zapatillas running', price: 59.5, description: 'Zapatillas ligeras para correr', category: 'shoes', image: 'https://via.placeholder.com/400x400.png?text=Zapatillas' },
  { id: 3, title: 'Mochila urbana', price: 29.0, description: 'Mochila resistente para uso diario', category: 'bags', image: 'https://via.placeholder.com/400x400.png?text=Mochila' },
  { id: 4, title: 'Auriculares Bluetooth', price: 39.99, description: 'Audio inalámbrico con cancelación pasiva', category: 'electronics', image: 'https://via.placeholder.com/400x400.png?text=Auriculares' },
  { id: 5, title: 'Reloj deportivo', price: 74.99, description: 'Seguimiento de actividad y notificaciones', category: 'electronics', image: 'https://via.placeholder.com/400x400.png?text=Reloj' },
  { id: 6, title: 'Gorra', price: 12.0, description: 'Gorra unisex ajustable', category: 'clothes', image: 'https://via.placeholder.com/400x400.png?text=Gorra' },
  { id: 7, title: 'Gafas de sol', price: 22.5, description: 'Protección UV400', category: 'accessories', image: 'https://via.placeholder.com/400x400.png?text=Gafas' },
  { id: 8, title: 'Cartera de piel', price: 28.75, description: 'Cartera compacta con múltiples compartimentos', category: 'accessories', image: 'https://via.placeholder.com/400x400.png?text=Cartera' },
];

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://fakestoreapi.com/products';

  getAll(): Observable<ProductItem[]> {
    return this.http.get<ProductItem[]>(this.baseUrl).pipe(
      catchError(() => of(MOCK_PRODUCTS))
    );
  }

  getById(id: number): Observable<ProductItem> {
    return this.http.get<ProductItem>(`${this.baseUrl}/${id}`).pipe(
      catchError(() => of(MOCK_PRODUCTS.find(p => p.id === id) ?? MOCK_PRODUCTS[0]))
    );
  }
}
