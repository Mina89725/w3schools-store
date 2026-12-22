import { Routes } from '@angular/router';
import { CustomerList } from './customers/customer-list/customer-list';
import { ProductForm } from './products/product-form/product-form';
import { ProductList } from './products/product-list/product-list';
import { ShipperForm } from './shippers/shipper-form/shipper-form';
import { SupplierList } from './suppliers/supplier-list/supplier-list';
export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: ProductList, title: 'Products' },
  { path: 'products/new', component: ProductForm, title: 'New product' },
  { path: 'customers', component: CustomerList, title: 'Customers' },
  { path: 'suppliers', component: SupplierList, title: 'Suppliers' },
  { path: 'shippers/new', component: ShipperForm, title: 'New shipper' },
];
