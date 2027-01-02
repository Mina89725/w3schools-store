import { Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { CategoryService } from '../category-service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-category-list',
  templateUrl: './category-list.html',
  styleUrl: './category-list.css',
  imports: [RouterLink],
})
export class CategoryList {
  private readonly service = inject(CategoryService);

  protected readonly categories = rxResource({
    stream: () => this.service.getCategories(),
  });
}