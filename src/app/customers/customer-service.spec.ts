import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { firstValueFrom } from 'rxjs';
import { Customer } from './customer';
import { CustomerService } from './customer-service';

const alfreds: Customer = {
  CustomerID: 1,
  CustomerName: 'Alfreds Futterkiste',
  ContactName: 'Maria Anders',
  Address: 'Obere Str. 57',
  City: 'Berlin',
  PostalCode: '12209',
  Country: 'Germany',
};

describe('CustomerService', () => {
  it('loads all customers from GET /api/customers', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const service = TestBed.inject(CustomerService);
    const api = TestBed.inject(HttpTestingController);

    const customers = firstValueFrom(service.getCustomers());
    const request = api.expectOne('/api/customers');
    request.flush([alfreds]);

    expect(request.request.method).toBe('GET');
    expect(await customers).toEqual([alfreds]);
  });
});