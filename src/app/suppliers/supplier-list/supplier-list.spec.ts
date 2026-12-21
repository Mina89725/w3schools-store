import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { SupplierService } from '../supplier-service';
import { SupplierList } from './supplier-list';

describe('SupplierList', () => {
  it('shows the suppliers', async () => {
    const supplier = { SupplierID: 1, SupplierName: 'Test AG', City: 'Bern' };

    TestBed.configureTestingModule({
      imports: [SupplierList],
      providers: [{ provide: SupplierService, useValue: { getSuppliers: () => of([supplier]) } }],
    });

    const fixture = TestBed.createComponent(SupplierList);
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain('Test AG');
  });
});