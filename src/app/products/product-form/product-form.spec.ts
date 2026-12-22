import { HttpErrorResponse } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import { NewProduct } from '../new-product';
import { ProductService } from '../product-service';
import { ProductForm } from './product-form';

const apiNotReachable = throwError(() => new Error('API not reachable'));
const apiRefuses = throwError(
  () => new HttpErrorResponse({ status: 400, error: { error: 'Data too long for column' } }),
);

function showProductForm(createProduct: (product: NewProduct) => Observable<number>) {
  TestBed.configureTestingModule({
    imports: [ProductForm],
    providers: [{ provide: ProductService, useValue: { createProduct } }],
  });
  const fixture = TestBed.createComponent(ProductForm);
  fixture.detectChanges();
  return fixture;
}

function typeInto(page: HTMLElement, selector: string, text: string) {
  const input = page.querySelector(selector) as HTMLInputElement;
  input.value = text;
  input.dispatchEvent(new Event('input'));
}

function fillInTestProdukt(page: HTMLElement) {
  typeInto(page, '#product-name', 'Test Produkt');
  typeInto(page, '#product-supplier', '1');
  typeInto(page, '#product-category', '1');
  typeInto(page, '#product-unit', '10 boxes');
  typeInto(page, '#product-price', '9.5');
}

describe('ProductForm', () => {
  it('points out empty fields, moves to the first one, and sends nothing', async () => {
    let sentProduct: NewProduct | undefined;
    const fixture = showProductForm((product) => {
      sentProduct = product;
      return of(78);
    });
    const page: HTMLElement = fixture.nativeElement;

    page.querySelector('button')?.click();
    await fixture.whenStable();

    expect(page.textContent).toContain('Enter the name of the product.');
    expect(page.textContent).toContain('The price must be greater than 0.');
    expect(document.activeElement?.id).toBe('product-name');
    expect(sentProduct).toBeUndefined();
  });

  it('saves the product and shows its new number', async () => {
    let sentProduct: NewProduct | undefined;
    const fixture = showProductForm((product) => {
      sentProduct = product;
      return of(78);
    });
    const page: HTMLElement = fixture.nativeElement;

    fillInTestProdukt(page);
    page.querySelector('button')?.click();
    await fixture.whenStable();

    expect(sentProduct).toEqual({
      ProductName: 'Test Produkt',
      SupplierID: 1,
      CategoryID: 1,
      Unit: '10 boxes',
      Price: 9.5,
    });
    expect(page.querySelector('[role="status"]')?.textContent).toContain('no. 78');
    expect(page.querySelector<HTMLInputElement>('#product-name')?.value).toBe('');
  });

  it('shows the reason when the REST API refuses the product', async () => {
    const fixture = showProductForm(() => apiRefuses);
    const page: HTMLElement = fixture.nativeElement;

    fillInTestProdukt(page);
    page.querySelector('button')?.click();
    await fixture.whenStable();

    expect(page.querySelector('[role="alert"]')?.textContent).toContain('Data too long for column');
    expect(page.querySelector('[role="alert"]')?.textContent).not.toContain('docker-compose');
  });

  it('tells the user that the product could not be saved, without any technical text', async () => {
    const fixture = showProductForm(() => apiNotReachable);
    const page: HTMLElement = fixture.nativeElement;

    fillInTestProdukt(page);
    page.querySelector('button')?.click();
    await fixture.whenStable();

    const message = page.querySelector('[role="alert"]')?.textContent;
    expect(message).toContain('The product could not be saved');
    expect(message).not.toContain('REST API');
    expect(message).not.toContain('docker-compose');
    expect(page.querySelector<HTMLInputElement>('#product-name')?.value).toBe('Test Produkt');
  });
});