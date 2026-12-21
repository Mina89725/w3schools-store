import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { firstValueFrom } from 'rxjs';
import { Supplier } from './supplier';
import { SupplierService } from './supplier-service';
const exotic: Supplier = {
  SupplierID: 1,
  SupplierName: 'Exotic Liquid',
  ContactName: 'Charlotte Cooper',
  Address: '49 Gilbert St.',
  City: 'Londona',
  PostalCode: 'EC1 4SD',
  Country: 'UK',
  Phone: '(171) 555-2222',
};
describe('SupplierService', () => {
  it('loads all suppliers from GET /api/suppliers', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const service = TestBed.inject(SupplierService);
    const api = TestBed.inject(HttpTestingController);
    const suppliers = firstValueFrom(service.getSuppliers());
    const request = api.expectOne('/api/suppliers');
    request.flush([exotic]);
    expect(request.request.method).toBe('GET');
    expect(await suppliers).toEqual([exotic]);
  });
});

