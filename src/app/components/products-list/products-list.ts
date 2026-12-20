import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { ProductDetails } from '../product-details/product-details';
@Component({
  imports: [ProductDetails],
  selector: 'app-products-list',
  styleUrl: './products-list.css',
  templateUrl: './products-list.html',
})
export class ProductsList implements OnInit {
  private productService = inject(ProductService);
  products = signal<Product[]>([]);
  isLoading = signal(false);
  errorMessage = signal<string | null>(null);

  // Currently selected product
  selectedProduct = signal<Product | null>(null);

  ngOnInit(): void {
    this.fetchProducts();
  }
  fetchProducts(): void {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.productService.getProducts().subscribe({
      next: (response) => {
        this.products.set(response.products);
        this.isLoading.set(false);
      },
      error: () => {
        this.errorMessage.set('Failed to fetch products. Please try again.');
        this.isLoading.set(false);
      },
    });
  }
  openProduct(product: Product): void {
    this.selectedProduct.set(product);
  }
  closeProductDetails(): void {
    this.selectedProduct.set(null);
  }
}
