import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api';
import { ShopService } from '../../services/shop.service';

@Component({
    selector: 'app-settings',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './settings.html',
    styleUrl: './settings.css'
})
export class Settings implements OnInit {
    shopConfig: any = {
        shopName: '',
        shopPhone: '',
        shopAddress: '',
        shopEmail: ''
    };
    loading = false;
    successMsg = '';
    errorMsg = '';

    private apiService = inject(ApiService);
    private shopService = inject(ShopService);

    ngOnInit() {
        this.loadConfig();
    }

    loadConfig() {
        this.apiService.getShopConfig().subscribe({
            next: (data) => {
                this.shopConfig = data;
            },
            error: (err) => {
                console.error('Error loading shop config:', err);
            }
        });
    }

    saveSettings() {
        this.loading = true;
        this.successMsg = '';
        this.errorMsg = '';

        this.apiService.updateShopConfig(this.shopConfig).subscribe({
            next: (data: any) => {
                this.shopConfig = data;
                this.shopService.refreshConfig(); // Refresh global state
                this.successMsg = 'Settings saved successfully!';
                this.loading = false;
                setTimeout(() => this.successMsg = '', 3000);
            },
            error: (err) => {
                this.errorMsg = 'Failed to save settings.';
                this.loading = false;
            }
        });
    }
}
