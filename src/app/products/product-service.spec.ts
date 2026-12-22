import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { firstValueFrom } from 'rxjs';
import { NewProduct } from './new-product';
import { Product } from './product';
import { ProductService } from './product-service';
const chais: Product = {
  ProductID: 1,
  ProductName: 'Chais',
  SupplierID: 1,
  CategoryID: 1,
  Unit: '10 boxes x 20 bags',
  Price: 18,
};
const testProdukt: NewProduct = {
  ProductName: 'Test Produkt',
  SupplierID: 1,
  CategoryID: 1,
  Unit: '10 boxes',
  Price: 9.5,
};
function setUp() {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()],
  });
  return {
    service: TestBed.inject(ProductService),
    api: TestBed.inject(HttpTestingController),
  };
}
describe('ProductService', () => {
  it('loads all products from GET /api/products', async () => {
    const { service, api } = setUp();
    const products = firstValueFrom(service.getProducts());
    const request = api.expectOne('/api/products');
    request.flush([chais]);
    expect(request.request.method).toBe('GET');
    expect(await products).toEqual([chais]);
  });
  it('loads one product with GET /api/products/1', async () => {
    const { service, api } = setUp();
    const product = firstValueFrom(service.getProduct(1));
    const request = api.expectOne('/api/products/1');
    request.flush([chais]);
    expect(request.request.method).toBe('GET');
    expect(await product).toEqual(chais);
  });
  it('returns undefined when no product has this ID', async () => {
    const { service, api } = setUp();
    const product = firstValueFrom(service.getProduct(999));
    api.expectOne('/api/products/999').flush([]);
    expect(await product).toBeUndefined();
  });
  it('saves a product with POST /api/products and returns its new ID', async () => {
    const { service, api } = setUp();
    const newId = firstValueFrom(service.createProduct(testProdukt));
    const request = api.expectOne('/api/products');
    request.flush({ affectedRows: 1, insertId: 78 });
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(testProdukt);
    expect(await newId).toBe(78);
  });
  it('changes a product with PATCH /api/products/78 and returns the affected rows', async () => {
    const { service, api } = setUp();
    const affected = firstValueFrom(service.updateProduct(78, testProdukt));
    const request = api.expectOne('/api/products/78');
    request.flush({ affectedRows: 1, insertId: 0 });
    expect(request.request.method).toBe('PATCH');
    expect(request.request.body).toEqual(testProdukt);
    expect(await affected).toBe(1);
  });
  it('deletes a product with DELETE /api/products/78 and returns the affected rows', async () => {
    const { service, api } = setUp();
    const affected = firstValueFrom(service.deleteProduct(78));
    const request = api.expectOne('/api/products/78');
    request.flush({ affectedRows: 1, insertId: 0 });
    expect(request.request.method).toBe('DELETE');
    expect(request.request.body).toBeNull();
    expect(await affected).toBe(1);
  });
});
