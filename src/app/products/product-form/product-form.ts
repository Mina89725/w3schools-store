import { Component, Injector, afterNextRender, inject, signal } from '@angular/core';
import { FieldTree, FormField, FormRoot, form, maxLength, min, required } from '@angular/forms/signals';
import { firstValueFrom } from 'rxjs';
import { refusalReason, understandableReason } from '../../api';
import { NewProduct } from '../new-product';
import { ProductService } from '../product-service';

const longestText = 255;

function emptyProduct(): NewProduct {
  return { ProductName: '', SupplierID: 0, CategoryID: 0, Unit: '', Price: 0 };
}

@Component({
  imports: [FormField, FormRoot],
  selector: 'app-product-form',
  templateUrl: './product-form.html',
})
export class ProductForm {
  private readonly productService = inject(ProductService);
  private readonly injector = inject(Injector);

  protected readonly product = signal(emptyProduct());
  protected readonly savedProductId = signal<number | undefined>(undefined);
  protected readonly refusal = signal<string | undefined>(undefined);
  protected readonly saveFailed = signal(false);

  protected readonly productForm = form(
    this.product,
    (field) => {
      required(field.ProductName, { message: 'Enter the name of the product.' });
      maxLength(field.ProductName, longestText, {
        message: `The name can have at most ${longestText} characters.`,
      });
      min(field.SupplierID, 1, { message: 'Enter the supplier ID (1 or higher).' });
      min(field.CategoryID, 1, { message: 'Enter the category ID (1 or higher).' });
      required(field.Unit, { message: 'Enter the unit, for example 10 boxes.' });
      maxLength(field.Unit, longestText, {
        message: `The unit can have at most ${longestText} characters.`,
      });
      min(field.Price, 0.01, { message: 'The price must be greater than 0.' });
    },
    {
      submission: {
        action: () => this.saveProduct(),
        onInvalid: () => this.focusFirstInvalidFieldAfterRender(),
      },
    },
  );

  protected showsError<T>(field: FieldTree<T>): boolean {
    return field().touched() && field().invalid();
  }

  private focusFirstInvalidFieldAfterRender() {
    afterNextRender(
      () => {
        const firstError = this.productForm().errorSummary()[0];
        firstError?.fieldTree().focusBoundControl();
      },
      { injector: this.injector },
    );
  }

  private async saveProduct() {
    this.clearMessages();
    try {
      const newId = await firstValueFrom(this.productService.createProduct(this.product()));
      this.savedProductId.set(newId);
      this.productForm().reset(emptyProduct());
    } catch (error) {
      this.showSaveError(error);
    }
  }

  private clearMessages() {
    this.savedProductId.set(undefined);
    this.refusal.set(undefined);
    this.saveFailed.set(false);
  }

  private showSaveError(error: unknown) {
    const reason = refusalReason(error);
    if (reason) {
      this.refusal.set(understandableReason(reason));
      return;
    }
    this.saveFailed.set(true);
  }
}