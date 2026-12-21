import { Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { CustomerService } from '../customer-service';

@Component({
  selector: 'app-customer-list',
  templateUrl: './customer-list.html',
  styleUrl: './customer-list.css',
})
export class CustomerList {
  private readonly service = inject(CustomerService);

  protected readonly customers = rxResource({
    stream: () => this.service.getCustomers(),
  });
}