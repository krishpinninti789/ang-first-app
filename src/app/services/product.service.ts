import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Product } from '../models/product.model';

@Service()
export class ProductService {
  private http = inject(HttpClient);

  private apiUrl = 'https://dummyjson.com/products';
  getProducts() {
    return this.http.get<{ products: Product[] }>(this.apiUrl);
  }
}
