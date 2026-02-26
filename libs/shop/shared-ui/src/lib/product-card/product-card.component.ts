import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Product } from '@org/models';

@Component({
  selector: 'shop-product-card',
  imports: [CurrencyPipe],
  template: `
    <div class="product-card" [class.out-of-stock]="product().quantity === 0">
      <div class="product-info">
        <h3 class="product-name">{{ product().name }}</h3>
        <div class="product-price">{{ product().price | currency }}</div>
        <div class="stock-badge" [class.in-stock]="product().quantity > 0">
          @if (product().quantity > 0) {
            In stock &mdash; {{ product().quantity }} left
          } @else {
            Out of stock
          }
        </div>
      </div>
    </div>
  `,
  styles: [`
    .product-card {
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      padding: 20px;
      background: white;
      display: flex;
      flex-direction: column;
      gap: 12px;
      transition: box-shadow 0.2s;
    }
    .product-card:hover {
      box-shadow: 0 4px 12px rgba(0,0,0,0.08);
    }
    .product-card.out-of-stock {
      opacity: 0.6;
    }
    .product-name {
      margin: 0;
      font-size: 1rem;
      font-weight: 600;
      color: #222;
    }
    .product-price {
      font-size: 1.2rem;
      font-weight: 700;
      color: #2c3e50;
    }
    .stock-badge {
      font-size: 0.85rem;
      padding: 4px 10px;
      border-radius: 12px;
      display: inline-block;
      background: #f0f0f0;
      color: #666;
    }
    .stock-badge.in-stock {
      background: #e6f4ea;
      color: #2e7d32;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCardComponent {
  readonly product = input.required<Product>();
}
