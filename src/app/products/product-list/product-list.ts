import { DecimalPipe } from '@angular/common';
import { Component, Injector, afterNextRender, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { refusalReason } from '../../api';
import { Product } from '../product';
import { ProductService } from '../product-service';

@Component({
  imports: [DecimalPipe],
  selector: 'app-product-list',
  styleUrl: './product-list.css',
  templateUrl: './product-list.html',
})
export class ProductList {
  private readonly productService = inject(ProductService);
  private readonly router = inject(Router);
  private readonly injector = inject(Injector);

  protected readonly products = rxResource({
    stream: () => this.productService.getProducts(),
  });

  protected readonly deletedName = signal<string | undefined>(undefined);
  protected readonly deleteRefusal = signal<string | undefined>(undefined);
  protected readonly deleteFailed = signal(false);

  protected changeProduct(product: Product) {
    void this.router.navigate(['/products', product.ProductID, 'edit']);
  }

  protected async deleteProduct(product: Product) {
    this.clearDeleteMessages();
    try {
      await firstValueFrom(this.productService.deleteProduct(product.ProductID));
      this.deletedName.set(product.ProductName);
      this.products.reload();
    } catch (error) {
      const reason = refusalReason(error);
      if (reason) {
        this.deleteRefusal.set(this.friendlyReason(reason));
      } else {
        this.deleteFailed.set(true);
      }
    }
    this.scrollToMessageAfterRender();
  }

  private clearDeleteMessages() {
    this.deletedName.set(undefined);
    this.deleteRefusal.set(undefined);
    this.deleteFailed.set(false);
  }

  private scrollToMessageAfterRender() {
    afterNextRender(
      () => {
        const message = document.querySelector('[role="alert"], [role="status"]');
        message?.scrollIntoView?.({ block: 'center' });
      },
      { injector: this.injector },
    );
  }

  private friendlyReason(reason: string): string {
    if (reason.toLowerCase().includes('foreign key')) {
      return 'This product is still used in orders, so it cannot be deleted.';
    }
    return 'The database refused to delete this product.';
  }
}