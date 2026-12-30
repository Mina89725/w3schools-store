import { HttpErrorResponse } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { NEVER, Observable, of, throwError } from 'rxjs';
import { Product } from '../product';
import { ProductService } from '../product-service';
import { ProductList } from './product-list';

const chais: Product = {
  ProductID: 1,
  ProductName: 'Chais',
  SupplierID: 1,
  CategoryID: 1,
  Unit: '10 boxes x 20 bags',
  Price: 18,
};

const apiNotReachable = throwError(() => new Error('API not reachable'));
const apiRefuses = throwError(
  () =>
    new HttpErrorResponse({
      status: 400,
      error: {
        error: 'Cannot delete or update a parent row: a foreign key constraint fails',
      },
    }),
);

function showProductList(
  getProducts: () => Observable<Product[]>,
  deleteProduct: (id: number) => Observable<number> = () => of(1),
) {
  TestBed.configureTestingModule({
    imports: [ProductList],
    providers: [
      provideRouter([{ path: 'products/:id/edit', children: [] }]),
      { provide: ProductService, useValue: { getProducts, deleteProduct } },
    ],
  });
  const fixture = TestBed.createComponent(ProductList);
  fixture.detectChanges();
  return fixture;
}

describe('ProductList', () => {
  it('shows a loading message until the API answers', () => {
    const page: HTMLElement = showProductList(() => NEVER).nativeElement;

    expect(page.querySelector('[role="status"]')?.textContent).toContain('Loading products');
  });

  it('shows the name, unit and price of each product', async () => {
    const fixture = showProductList(() => of([chais]));
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;

    const products = page.querySelectorAll('li');
    expect(products).toHaveLength(1);
    expect(products[0].querySelector('h2')?.textContent).toContain('Chais');
    expect(products[0].textContent).toContain('10 boxes x 20 bags');
    expect(products[0].textContent).toContain('CHF 18.00');
  });

  it('opens the change page of the product when you press "Change"', async () => {
    const fixture = showProductList(() => of([chais]));
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;

    const button = page.querySelector<HTMLButtonElement>('button[aria-label="Change Chais"]');
    expect(button?.textContent).toContain('Change');
    button?.click();
    await fixture.whenStable();

    expect(TestBed.inject(Router).url).toBe('/products/1/edit');
  });

  it('says so when there are no products', async () => {
    const fixture = showProductList(() => of([]));
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;

    expect(page.querySelector('[role="status"]')?.textContent).toContain('no products');
  });

  it('tells the user that the products could not be loaded, without any technical text', async () => {
    const fixture = showProductList(() => apiNotReachable);
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;

    const message = page.querySelector('[role="alert"]')?.textContent;
    expect(message).toContain('The products could not be loaded');
    expect(message).not.toContain('REST API');
    expect(message).not.toContain('docker-compose');
  });

  it('loads the products again when you press "Try again"', async () => {
    let apiAnswer: Observable<Product[]> = apiNotReachable;
    const fixture = showProductList(() => apiAnswer);
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;

    apiAnswer = of([chais]);
    page.querySelector('button')?.click();
    await fixture.whenStable();

    expect(page.querySelector('[role="alert"]')).toBeNull();
    expect(page.querySelectorAll('li')).toHaveLength(1);
  });

  it('deletes a product with its ID, shows its name and loads the list again', async () => {
    let rows: Product[] = [chais];
    let deletedId: number | undefined;
    const fixture = showProductList(
      () => of(rows),
      (id) => {
        deletedId = id;
        rows = [];
        return of(1);
      },
    );
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;

    page.querySelector<HTMLButtonElement>('button[aria-label="Delete Chais"]')?.click();
    await fixture.whenStable();

    expect(deletedId).toBe(1);
    expect(page.querySelector('[role="status"]')?.textContent).toContain('Chais');
    expect(page.querySelectorAll('li')).toHaveLength(0);
  });

  it('shows an understandable message when the database refuses to delete the product', async () => {
    const fixture = showProductList(
      () => of([chais]),
      () => apiRefuses,
    );
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;

    page.querySelector<HTMLButtonElement>('button[aria-label="Delete Chais"]')?.click();
    await fixture.whenStable();

    const message = page.querySelector('[role="alert"]')?.textContent;
    expect(message).toContain('still used in orders');
    expect(message).not.toContain('foreign key');
    expect(page.querySelectorAll('li')).toHaveLength(1);
  });

  it('tells the user that the product could not be deleted, without any technical text', async () => {
    const fixture = showProductList(
      () => of([chais]),
      () => apiNotReachable,
    );
    await fixture.whenStable();
    const page: HTMLElement = fixture.nativeElement;

    page.querySelector<HTMLButtonElement>('button[aria-label="Delete Chais"]')?.click();
    await fixture.whenStable();

    const message = page.querySelector('[role="alert"]')?.textContent;
    expect(message).toContain('The product could not be deleted');
    expect(message).not.toContain('REST API');
    expect(message).not.toContain('docker-compose');
    expect(page.querySelectorAll('li')).toHaveLength(1);
  });
});