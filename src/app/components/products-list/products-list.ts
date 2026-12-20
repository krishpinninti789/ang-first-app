import { Component, inject, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  imports: [],
  selector: 'app-products-list',
  styleUrl: './products-list.css',
  templateUrl: './products-list.html',
})
export class ProductsList implements OnInit {
  private productService = inject(ProductService);
  products: Product[] = [];
  isLoading = false;
  errorMessage: string | null = null;

  ngOnInit(): void {
    this.fetchProducts();
  }
  fetchProducts(): void {
    this.isLoading = true;
    this.errorMessage = null;

    this.productService.getProducts().subscribe({
      next: (response) => {
        this.products = response.products;
        this.isLoading = false;
      },
      error: () => {
        this.errorMessage = 'Failed to fetch products. Please try again.';
        this.isLoading = false;
      },
    });
  }
}
