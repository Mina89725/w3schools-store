import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { API_BASE_URL, ChangeResult, CreateResult } from '../api';
import { NewProduct } from './new-product';
import { Product } from './product';
@Service()
export class ProductService {
  private readonly http = inject(HttpClient);
  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${API_BASE_URL}/products`);
  }
  getProduct(id: number): Observable<Product | undefined> {
    return this.http
      .get<Product[]>(`${API_BASE_URL}/products/${id}`)
      .pipe(map((rows) => rows[0]));
  }
  createProduct(product: NewProduct): Observable<number> {
    return this.http
      .post<CreateResult>(`${API_BASE_URL}/products`, product)
      .pipe(map((result) => result.insertId));
  }
  updateProduct(id: number, product: NewProduct): Observable<number> {
    return this.http
      .patch<ChangeResult>(`${API_BASE_URL}/products/${id}`, product)
      .pipe(map((result) => result.affectedRows));
  }
  deleteProduct(id: number): Observable<number> {
    return this.http
      .delete<ChangeResult>(`${API_BASE_URL}/products/${id}`)
      .pipe(map((result) => result.affectedRows));
  }
}

