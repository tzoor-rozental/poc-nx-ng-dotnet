import { Component, inject, signal, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { ProductsService } from '@org/shop/data';
import { Product } from '@org/models';
import {
  ProductGridComponent,
  LoadingSpinnerComponent,
  ErrorMessageComponent,
} from '@org/shop/shared-ui';

@Component({
  selector: 'shop-product-list',
  imports: [ProductGridComponent, LoadingSpinnerComponent, ErrorMessageComponent],
  template: `
    <div class="product-list-container">
      <header class="page-header">
        <h1>Products</h1>
      </header>

      @if (loading()) {
        <shop-loading-spinner />
      } @else if (error()) {
        <shop-error-message [message]="error() ?? undefined" (retry)="load()" />
      } @else {
        <shop-product-grid [products]="products()" />
      }
    </div>
  `,
  styles: [`
    .product-list-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 24px;
    }
    .page-header {
      text-align: center;
      margin-bottom: 40px;
    }
    .page-header h1 {
      font-size: 2rem;
      color: #333;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductListComponent implements OnInit {
  private readonly productsService = inject(ProductsService);

  readonly products = signal<Product[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading.set(true);
    this.error.set(null);

    this.productsService.getProducts().subscribe({
      next: (products) => {
        this.products.set(products);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load products. Is the catalog service running?');
        this.loading.set(false);
      },
    });
  }
}
