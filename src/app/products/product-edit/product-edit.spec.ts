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
const apiRefuses = throwError(
  () => new HttpErrorResponse({ status: 400, error: { error: 'Data too long for column' } }),
);
async function showProductEdit(
  row: Product | undefined,
  updateProduct: (id: number, product: NewProduct) => Observable<number> = () => of(1),
) {
  TestBed.configureTestingModule({
    imports: [ProductEdit],
    providers: [
      { provide: ProductService, useValue: { getProduct: () => of(row), updateProduct } },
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
    const fixture = await showProductEdit(testProdukt);
    const page: HTMLElement = fixture.nativeElement;
    expect(page.querySelector<HTMLInputElement>('#product-name')?.value).toBe('Test Produkt');
    expect(page.querySelector<HTMLInputElement>('#product-unit')?.value).toBe('10 boxes');
    expect(page.querySelector<HTMLInputElement>('#product-price')?.value).toBe('9.5');
  });
  it('saves the changed product with its ID and shows that it was saved', async () => {
    let sent: { id: number; product: NewProduct } | undefined;
    const fixture = await showProductEdit(testProdukt, (id, product) => {
      sent = { id, product };
      return of(1);
    });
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
    const fixture = await showProductEdit(undefined);
    const page: HTMLElement = fixture.nativeElement;
    expect(page.textContent).toContain('The product could not be found.');
    expect(page.querySelector('#product-name')).toBeNull();
  });
  it('shows the reason when the REST API refuses the change', async () => {
    const fixture = await showProductEdit(testProdukt, () => apiRefuses);
    const page: HTMLElement = fixture.nativeElement;
    page.querySelector('button')?.click();
    await fixture.whenStable();
    expect(page.querySelector('[role="alert"]')?.textContent).toContain('Data too long for column');
  });
});
