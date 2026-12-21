import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { API_BASE_URL, CreateResult } from '../api';
import { NewProduct } from './new-product';
import { Product } from './product';
@Service()
export class ProductService {
  private readonly http = inject(HttpClient);
  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${API_BASE_URL}/products`);
  }
  createProduct(product: NewProduct): Observable<number> {
    return this.http
      .post<CreateResult>(`${API_BASE_URL}/products`, product)
      .pipe(map((result) => result.insertId));
  }
}