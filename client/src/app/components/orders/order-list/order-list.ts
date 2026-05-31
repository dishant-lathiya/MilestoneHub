import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../../services/api';
import { ReceiptModal } from '../../receipt-modal/receipt-modal';

type Tab = 'All' | 'Pending' | 'Completed' | 'Cancelled';

@Component({
  selector: 'app-order-list',
  standalone: true,
  imports: [CommonModule, RouterLink, ReceiptModal],
  templateUrl: './order-list.html',
  styleUrl: './order-list.css'
})
export class OrderList implements OnInit {
  orders: any[] = [];
  filteredOrders: any[] = [];
  currentTab: Tab = 'All';
  loading = true;
  selectedOrderForReceipt: any = null;

  private apiService = inject(ApiService);

  ngOnInit() {
    this.apiService.getOrders().subscribe({
      next: (data) => {
        this.orders = data;
        this.filterOrders();
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  showReceipt(order: any) {
    this.selectedOrderForReceipt = order;
  }

  closeReceipt() {
    this.selectedOrderForReceipt = null;
  }

  setTab(tab: Tab) {
    this.currentTab = tab;
    this.filterOrders();
  }

  filterOrders() {
    if (this.currentTab === 'All') {
      this.filteredOrders = this.orders;
    } else {
      this.filteredOrders = this.orders.filter(o => o.status === this.currentTab);
    }
  }

  markAsCompleted(id: string) {
    if (confirm('Mark this order as delivered/completed?')) {
      this.apiService.updateOrderStatus(id, 'Completed').subscribe(() => {
        const order = this.orders.find(o => o._id === id);
        if (order) {
          order.status = 'Completed';
          this.filterOrders();
        }
      });
    }
  }
}
