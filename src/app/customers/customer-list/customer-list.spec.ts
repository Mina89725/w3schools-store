import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { CustomerService } from '../customer-service';
import { CustomerList } from './customer-list';

describe('CustomerList', () => {
  it('shows the customers', async () => {
    const customer = { CustomerID: 1, CustomerName: 'Test AG', City: 'Bern' };

    TestBed.configureTestingModule({
      imports: [CustomerList],
      providers: [{ provide: CustomerService, useValue: { getCustomers: () => of([customer]) } }],
    });

    const fixture = TestBed.createComponent(CustomerList);
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain('Test AG');
  });
});