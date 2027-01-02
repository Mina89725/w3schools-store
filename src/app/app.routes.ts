import { Routes } from '@angular/router';
import { CustomerList } from './customers/customer-list/customer-list';
import { ProductEdit } from './products/product-edit/product-edit';
import { ProductForm } from './products/product-form/product-form';
import { ProductList } from './products/product-list/product-list';
import { ShipperForm } from './shippers/shipper-form/shipper-form';
import { SupplierList } from './suppliers/supplier-list/supplier-list';
import { CategoryList } from './categories/category-list/category-list';
import { CategoryForm } from './categories/category-form/category-form';
import { CategoryEdit } from './categories/category-edit/category-edit';
export const routes: Routes = [
  { path: '', redirectTo: 'products', pathMatch: 'full' },
  { path: 'products', component: ProductList, title: 'Products' },
  { path: 'products/new', component: ProductForm, title: 'New product' },
  { path: 'products/:id/edit', component: ProductEdit, title: 'Change product' },
  { path: 'customers', component: CustomerList, title: 'Customers' },
  { path: 'suppliers', component: SupplierList, title: 'Suppliers' },
  { path: 'shippers/new', component: ShipperForm, title: 'New shipper' },
  { path: 'categories', component: CategoryList, title: 'Categories' },
  { path: 'categories/new', component: CategoryForm, title: 'New category' },
  { path: 'categories/:id/edit', component: CategoryEdit, title: 'Edit category' },
];