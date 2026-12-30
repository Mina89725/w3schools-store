import { HttpErrorResponse } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { Observable, of, throwError } from 'rxjs';
import { NewProduct } from '../new-product';
import { Product } from '../product';
import { ProductService } from '../product-service';
import { ProductEdit } from './product-edit';

const testProdukt: Product = {
  ProductID: 78,
  ProductName: 'Test Produkt',
  SupplierID: 1,
  CategoryID: 1,
  Unit: '10 boxes',
  Price: 9.5,
};

const apiNotReachable = throwError(() => new Error('API not reachable'));
const apiRefusesTooLong = throwError(
  () => new HttpErrorResponse({ status: 400, error: { error: 'Data too long for column' } }),
);
const apiRefusesUnknownSupplier = throwError(
  () =>
    new HttpErrorResponse({
      status: 400,
      error: { error: 'Cannot add or update a child row: a foreign key constraint fails' },
    }),
);

async function showProductEdit(
  getProduct: () => Observable<Product | undefined>,
  updateProduct: (id: number, product: NewProduct) => Observable<number> = () => of(1),
) {
  TestBed.configureTestingModule({
    imports: [ProductEdit],
    providers: [
      { provide: ProductService, useValue: { getProduct, updateProduct } },
      {
        provide: ActivatedRoute,
        useValue: { snapshot: { paramMap: convertToParamMap({ id: '78' }) } },
      },
    ],
  });
  const fixture = TestBed.createComponent(ProductEdit);
  fixture.detectChanges();
  await fixture.whenStable();
  fixture.detectChanges();
  return fixture;
}

function typeInto(page: HTMLElement, selector: string, text: string) {
  const input = page.querySelector(selector) as HTMLInputElement;
  input.value = text;
  input.dispatchEvent(new Event('input'));
}

describe('ProductEdit', () => {
  it('shows the current values of the product in the fields', async () => {
    const fixture = await showProductEdit(() => of(testProdukt));
    const page: HTMLElement = fixture.nativeElement;

    expect(page.querySelector<HTMLInputElement>('#product-name')?.value).toBe('Test Produkt');
    expect(page.querySelector<HTMLInputElement>('#product-unit')?.value).toBe('10 boxes');
    expect(page.querySelector<HTMLInputElement>('#product-price')?.value).toBe('9.5');
  });

  it('saves the changed product with its ID and shows that it was saved', async () => {
    let sent: { id: number; product: NewProduct } | undefined;
    const fixture = await showProductEdit(
      () => of(testProdukt),
      (id, product) => {
        sent = { id, product };
        return of(1);
      },
    );
    const page: HTMLElement = fixture.nativeElement;

    typeInto(page, '#product-name', 'Test Produkt geändert');
    page.querySelector('button')?.click();
    await fixture.whenStable();

    expect(sent).toEqual({
      id: 78,
      product: {
        ProductName: 'Test Produkt geändert',
        SupplierID: 1,
        CategoryID: 1,
        Unit: '10 boxes',
        Price: 9.5,
      },
    });
    expect(page.querySelector('[role="status"]')?.textContent).toContain('was saved');
  });

  it('shows a message instead of the form when no product has this ID', async () => {
    const fixture = await showProductEdit(() => of(undefined));
    const page: HTMLElement = fixture.nativeElement;

    expect(page.textContent).toContain('The product could not be found.');
    expect(page.querySelector('#product-name')).toBeNull();
  });

  it('tells the user that the product could not be loaded, without any technical text', async () => {
    const fixture = await showProductEdit(() => apiNotReachable);
    const page: HTMLElement = fixture.nativeElement;

    const message = page.querySelector('[role="alert"]')?.textContent;
    expect(message).toContain('The product could not be loaded');
    expect(message).not.toContain('REST API');
    expect(message).not.toContain('docker-compose');
    expect(page.querySelector('#product-name')).toBeNull();
  });

  it('says in one simple sentence that a text is too long', async () => {
    const fixture = await showProductEdit(
      () => of(testProdukt),
      () => apiRefusesTooLong,
    );
    const page: HTMLElement = fixture.nativeElement;

    page.querySelector('button')?.click();
    await fixture.whenStable();

    const message = page.querySelector('[role="alert"]')?.textContent;
    expect(message).toContain('The product could not be saved');
    expect(message).toContain('One of the texts is too long.');
    expect(message).not.toContain('Data too long for column');
    expect(message).not.toContain('REST API');
  });

  it('says in one simple sentence that the supplier or category does not exist', async () => {
    const fixture = await showProductEdit(
      () => of(testProdukt),
      () => apiRefusesUnknownSupplier,
    );
    const page: HTMLElement = fixture.nativeElement;

    page.querySelector('button')?.click();
    await fixture.whenStable();

    const message = page.querySelector('[role="alert"]')?.textContent;
    expect(message).toContain('The supplier or the category does not exist.');
    expect(message).not.toContain('foreign key');
  });

  it('tells the user that the product could not be saved, without any technical text', async () => {
    const fixture = await showProductEdit(
      () => of(testProdukt),
      () => apiNotReachable,
    );
    const page: HTMLElement = fixture.nativeElement;

    page.querySelector('button')?.click();
    await fixture.whenStable();

    const message = page.querySelector('[role="alert"]')?.textContent;
    expect(message).toContain('The product could not be saved');
    expect(message).not.toContain('REST API');
    expect(message).not.toContain('docker-compose');
    expect(page.querySelector<HTMLInputElement>('#product-name')?.value).toBe('Test Produkt');
  });
});