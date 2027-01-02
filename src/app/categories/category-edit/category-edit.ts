import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { CategoryService } from '../category-service';

@Component({
  selector: 'app-category-edit',
  imports: [FormsModule],
  templateUrl: './category-edit.html',
  styleUrl: './category-edit.css',
})
export class CategoryEdit {
  private readonly service = inject(CategoryService);
  private readonly route = inject(ActivatedRoute);
  private readonly id = Number(this.route.snapshot.paramMap.get('id'));

  categoryName = '';
  description = '';

  loading = signal(true);
  loadFailed = signal(false);
  saving = signal(false);
  success = signal(false);
  saveFailed = signal(false);

  constructor() {
    this.loadCategory();
  }

  private async loadCategory() {
    try {
      const category = await firstValueFrom(
        this.service.getCategory(this.id)
      );

      if (category) {
        this.categoryName = category.CategoryName;
        this.description = category.Description;
      } else {
        this.loadFailed.set(true);
      }
    } catch {
      this.loadFailed.set(true);
    } finally {
      this.loading.set(false);
    }
  }

  async saveCategory() {
    this.saving.set(true);
    this.success.set(false);
    this.saveFailed.set(false);

    try {
      const affectedRows = await firstValueFrom(
        this.service.updateCategory(this.id, {
          CategoryName: this.categoryName,
          Description: this.description,
        })
      );

      this.success.set(affectedRows > 0);
      this.saveFailed.set(affectedRows === 0);
    } catch {
      this.saveFailed.set(true);
    } finally {
      this.saving.set(false);
    }
  }
}