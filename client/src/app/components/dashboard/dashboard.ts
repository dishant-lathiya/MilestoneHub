import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
  standalone: true
})
export class DashboardComponent implements OnInit {
  stats: any = {
    totalProducts: 0,
    lowStockCount: 0,
    inventoryValue: 0,
    categoryStats: [],
    recentTransactions: []
  };

  pendingOrders: any[] = [];

  private apiService = inject(ApiService);

  ngOnInit() {
    this.loadStats();
    this.loadPendingOrders();
  }

  loadStats() {
    this.apiService.getDashboardStats().subscribe({
      next: (data) => {
        this.stats = data;
      },
      error: (err) => console.error(err)
    });
  }

  loadPendingOrders() {
    this.apiService.getOrders().subscribe({
      next: (orders) => {
        // Filter for pending orders
        this.pendingOrders = orders.filter(order => order.status === 'Pending');
      },
      error: (err) => console.error('Failed to load orders', err)
    });
  }
}
