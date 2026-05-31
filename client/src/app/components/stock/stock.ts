import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-stock',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stock.html',
  styleUrl: './stock.css'
})
export class Stock implements OnInit {
  products: any[] = [];
  categories: any[] = [];
  selectedCategory: string = 'All';
  loading = true;
  totalValue = 0;

  private apiService = inject(ApiService);

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.loading = true;
    this.apiService.getProducts().subscribe({
      next: (data) => {
        this.products = data;
        this.extractCategories();
        this.calculateTotalValue();
        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  extractCategories() {
    const cats = new Set(this.products.map(p => p.category));
    this.categories = ['All', ...cats];
  }

  calculateTotalValue() {
    this.totalValue = this.products.reduce((acc, p) => acc + (p.price * p.quantity), 0);
  }

  filterByCategory(category: string) {
    this.selectedCategory = category;
  }

  get filteredProducts() {
    if (this.selectedCategory === 'All') return this.products;
    return this.products.filter(p => p.category === this.selectedCategory);
  }
}
