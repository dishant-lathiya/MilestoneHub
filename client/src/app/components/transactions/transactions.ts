import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-transactions',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './transactions.html',
    styleUrl: './transactions.css'
})
export class Transactions implements OnInit {
    transactions: any[] = [];
    searchQuery = '';
    loading = true;
    error = '';

    private apiService = inject(ApiService);

    ngOnInit() {
        this.loadTransactions();
    }

    loadTransactions() {
        this.loading = true;
        this.apiService.getTransactions().subscribe({
            next: (data) => {
                this.transactions = data;
                this.loading = false;
            },
            error: (err) => {
                this.error = 'Failed to load transaction history';
                this.loading = false;
            }
        });
    }

    get filteredTransactions() {
        if (!this.searchQuery) return this.transactions;
        const query = this.searchQuery.toLowerCase();
        return this.transactions.filter(t =>
            t.product?.name?.toLowerCase().includes(query) ||
            t.type?.toLowerCase().includes(query) ||
            t.relatedOrder?.customerName?.toLowerCase().includes(query)
        );
    }
}
