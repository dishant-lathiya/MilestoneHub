import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard';
import { Login } from './components/login/login';
import { ProductList } from './components/products/product-list/product-list';
import { ProductForm } from './components/products/product-form/product-form';
import { CustomerList } from './components/customers/customer-list/customer-list';
import { CustomerForm } from './components/customers/customer-form/customer-form';
import { Stock } from './components/stock/stock';
import { SupplierList } from './components/suppliers/supplier-list/supplier-list';
import { SupplierForm } from './components/suppliers/supplier-form/supplier-form';
import { OrderList } from './components/orders/order-list/order-list';
import { OrderForm } from './components/orders/order-form/order-form';
import { Reports } from './components/reports/reports';
import { Staff } from './components/staff/staff';
import { Transactions } from './components/transactions/transactions';
import { Settings } from './components/settings/settings';

import { authGuard } from './auth.guard';
import { adminGuard } from './admin.guard';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: Login },
    { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard, adminGuard] },
    { path: 'products', component: ProductList, canActivate: [authGuard, adminGuard] },
    { path: 'products/new', component: ProductForm, canActivate: [authGuard, adminGuard] },
    { path: 'products/edit/:id', component: ProductForm, canActivate: [authGuard, adminGuard] },
    { path: 'customers', component: CustomerList, canActivate: [authGuard, adminGuard] },
    { path: 'customers/new', component: CustomerForm, canActivate: [authGuard, adminGuard] },
    { path: 'customers/edit/:id', component: CustomerForm, canActivate: [authGuard, adminGuard] },
    { path: 'stock', component: Stock, canActivate: [authGuard] },
    { path: 'suppliers', component: SupplierList, canActivate: [authGuard, adminGuard] },
    { path: 'suppliers/new', component: SupplierForm, canActivate: [authGuard, adminGuard] },
    { path: 'suppliers/edit/:id', component: SupplierForm, canActivate: [authGuard, adminGuard] },
    { path: 'orders', component: OrderList, canActivate: [authGuard] },
    { path: 'orders/new', component: OrderForm, canActivate: [authGuard] },
    { path: 'reports', component: Reports, canActivate: [authGuard, adminGuard] },
    { path: 'staff', component: Staff, canActivate: [authGuard, adminGuard] },
    { path: 'transactions', component: Transactions, canActivate: [authGuard] },
    { path: 'settings', component: Settings, canActivate: [authGuard, adminGuard] },
];
