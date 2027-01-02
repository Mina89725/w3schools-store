import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { CategoryService } from '../category-service';

@Component({
  selector: 'app-category-form',
  imports: [FormsModule],
  templateUrl: './category-form.html',
  styleUrl: './category-form.css',
})
export class CategoryForm {
  private readonly service = inject(CategoryService);

  categoryName = '';
  description = '';

  saving = signal(false);
  success = signal(false);
  saveFailed = signal(false);

  async saveCategory() {
    this.saving.set(true);
    this.success.set(false);
    this.saveFailed.set(false);

    try {
      await firstValueFrom(this.service.createCategory({
        CategoryName: this.categoryName,
        Description: this.description,
      }));

      this.success.set(true);
      this.categoryName = '';
      this.description = '';
    } catch {
      this.saveFailed.set(true);
    } finally {
      this.saving.set(false);
    }
  }
}