import { DecimalPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { refusalReason } from '../../api';
import { Product } from '../product';
import { ProductService } from '../product-service';
@Component({
  imports: [DecimalPipe, RouterLink],
  selector: 'app-product-list',
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList {
  private readonly productService = inject(ProductService);
  protected readonly products = rxResource({
    stream: () => this.productService.getProducts(),
  });
  protected readonly deletedName = signal<string | undefined>(undefined);
  protected readonly deleteRefusal = signal<string | undefined>(undefined);
  protected readonly deleteFailed = signal(false);
  protected async deleteProduct(product: Product) {
    this.clearDeleteMessages();
    try {
      await firstValueFrom(this.productService.deleteProduct(product.ProductID));
      this.deletedName.set(product.ProductName);
      this.products.reload();
    } catch (error) {
      const reason = refusalReason(error);
      if (reason) {
        this.deleteRefusal.set(reason);
        return;
      }
      this.deleteFailed.set(true);
    }
  }
  private clearDeleteMessages() {
    this.deletedName.set(undefined);
    this.deleteRefusal.set(undefined);
    this.deleteFailed.set(false);
  }
}