import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { firstValueFrom } from 'rxjs';
import { CategoryService } from './category-service';

describe('CategoryService', () => {
  it('loads categories from the API', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    const service = TestBed.inject(CategoryService);
    const api = TestBed.inject(HttpTestingController);

    const categories = firstValueFrom(service.getCategories());
    const request = api.expectOne('/api/categories');

    const example = {
      CategoryID: 1,
      CategoryName: 'Beverages',
      Description: 'Soft drinks',
    };

    request.flush([example]);

    expect(request.request.method).toBe('GET');
    expect(await categories).toEqual([example]);
  });
  it('creates a new category', async () => {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()],
  });

  const service = TestBed.inject(CategoryService);
  const api = TestBed.inject(HttpTestingController);

  const newCategory = {
    CategoryName: 'Test Category',
    Description: 'Created for testing',
  };

  const result = firstValueFrom(service.createCategory(newCategory));
  const request = api.expectOne('/api/categories');

  expect(request.request.method).toBe('POST');
  expect(request.request.body).toEqual(newCategory);

  request.flush({ insertId: 9 });

  expect(await result).toBe(9);
});
it('updates an existing category', async () => {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()],
  });

  const service = TestBed.inject(CategoryService);
  const api = TestBed.inject(HttpTestingController);

  const updatedCategory = {
    CategoryName: 'Updated category',
    Description: 'Updated description',
  };

  const result = firstValueFrom(
    service.updateCategory(1, updatedCategory)
  );

  const request = api.expectOne('/api/categories/1');

  expect(request.request.method).toBe('PATCH');
  expect(request.request.body).toEqual(updatedCategory);

  request.flush({ affectedRows: 1 });

  expect(await result).toBe(1);
});
});