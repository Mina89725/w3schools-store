import { Component, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { SupplierService } from '../supplier-service';

@Component({
  selector: 'app-supplier-list',
  templateUrl: './supplier-list.html',
  styleUrl: './supplier-list.css',
})
export class SupplierList {
  private readonly service = inject(SupplierService);

  protected readonly suppliers = rxResource({
    stream: () => this.service.getSuppliers(),
  });
}