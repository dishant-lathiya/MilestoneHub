import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../../services/api';

@Component({
  selector: 'app-order-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './order-form.html',
  styleUrl: './order-form.css'
})
export class OrderForm implements OnInit {
  // Data
  products: any[] = [];
  customers: any[] = [];

  // New Customer State
  isNewCustomer = false;
  newCustomerData = {
    name: '',
    email: '',
    phone: '',
    address: ''
  };

  // Selection State
  selectedCustomer: string = '';
  selectedProduct: string = '';
  deliveryDate: string = '';

  // Cart State
  cart: any[] = [];

  loading = false;
  error = '';

  private apiService = inject(ApiService);
  private router = inject(Router);

  ngOnInit() {
    this.loading = true;
    // Load products and customers
    this.apiService.getProducts().subscribe(p => {
      this.products = p.filter((x: any) => x.quantity > 0);
      this.checkLoading();
    });
    this.apiService.getCustomers().subscribe(c => {
      this.customers = c;
      this.checkLoading();
    });
  }

  checkLoading() {
    if (this.products && this.customers) this.loading = false;
  }

  addToCart() {
    if (!this.selectedProduct) return;

    const product = this.products.find(p => p._id === this.selectedProduct);
    if (!product) return;

    const existingItem = this.cart.find(item => item.product === product._id);

    if (existingItem) {
      if (existingItem.quantity < product.quantity) {
        existingItem.quantity++;
      }
    } else {
      this.cart.push({
        product: product._id,
        name: product.name,
        price: product.price,
        quantity: 1,
        maxStock: product.quantity
      });
    }
  }

  removeFromCart(index: number) {
    this.cart.splice(index, 1);
  }

  updateQuantity(item: any, change: number) {
    const newQty = item.quantity + change;
    if (newQty > 0 && newQty <= item.maxStock) {
      item.quantity = newQty;
    }
  }

  get totalAmount() {
    return this.cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  }

  submitOrder() {
    if (this.cart.length === 0) return;

    this.loading = true;

    // Construct Order Data
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const orderData: any = {
      products: this.cart,
      totalAmount: this.totalAmount,
      expectedDeliveryDate: this.deliveryDate ? this.deliveryDate : null,
      userId: user._id
    };

    if (this.isNewCustomer) {
      orderData.newCustomer = this.newCustomerData;
    } else {
      orderData.customer = this.selectedCustomer || null;
    }

    console.log('Submitting order:', orderData);

    this.apiService.createOrder(orderData).subscribe({
      next: (res) => {
        console.log('Order created:', res);
        this.loading = false;
        this.router.navigate(['/orders']);
      },
      error: (err) => {
        console.error('Order creation failed:', err);
        this.error = err.error?.message || 'Failed to create order';
        this.loading = false;
      }
    });
  }
}
