import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient) { }

  // Dashboard Stats
  getDashboardStats(): Observable<any> {
    return this.http.get(`${this.apiUrl}/products/stats/dashboard`);
  }

  // Products
  getProducts(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/products`);
  }

  getProduct(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/products/${id}`);
  }

  createProduct(product: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/products`, product);
  }

  updateProduct(id: string, product: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/products/${id}`, product);
  }

  deleteProduct(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/products/${id}`);
  }

  // Customers
  getCustomers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/customers`);
  }

  getCustomer(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/customers/${id}`);
  }

  createCustomer(customer: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/customers`, customer);
  }

  updateCustomer(id: string, customer: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/customers/${id}`, customer);
  }

  deleteCustomer(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/customers/${id}`);
  }

  // Suppliers
  getSuppliers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/suppliers`);
  }

  getSupplier(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/suppliers/${id}`);
  }

  createSupplier(supplier: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/suppliers`, supplier);
  }

  updateSupplier(id: string, supplier: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/suppliers/${id}`, supplier);
  }

  deleteSupplier(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/suppliers/${id}`);
  }

  // Orders
  getOrders(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/orders`, this.getAuthHeader());
  }

  createOrder(order: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/orders`, order, this.getAuthHeader());
  }

  updateOrderStatus(id: string, status: string): Observable<any> {
    return this.http.patch<any>(`${this.apiUrl}/orders/${id}/status`, { status }, this.getAuthHeader());
  }

  // Reports
  getDailyReport(date?: string): Observable<any> {
    const params = date ? `?date=${date}` : '';
    return this.http.get<any>(`${this.apiUrl}/reports/daily${params}`);
  }

  // Notifications
  getNotifications(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/notifications`);
  }

  // Transactions
  getTransactions(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/transactions`, this.getAuthHeader());
  }

  // Shop Config
  getShopConfig(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/shop-config`);
  }

  updateShopConfig(config: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/shop-config`, config, this.getAuthHeader());
  }

  // Auth
  login(credentials: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/auth/login`, credentials);
  }

  getUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/auth/users`, this.getAuthHeader());
  }

  registerUser(userData: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/auth/register`, userData, this.getAuthHeader());
  }

  deleteUser(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/auth/users/${id}`, this.getAuthHeader());
  }

  private getAuthHeader() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    return {
      headers: { Authorization: `Bearer ${user.token}` }
    };
  }
}
