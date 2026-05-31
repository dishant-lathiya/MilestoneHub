import { Injectable, inject } from '@angular/core';
import { ApiService } from './api';
import { BehaviorSubject } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class ShopService {
    private api = inject(ApiService);
    private configSubject = new BehaviorSubject<any>(null);
    config$ = this.configSubject.asObservable();

    constructor() {
        this.refreshConfig();
    }

    refreshConfig() {
        this.api.getShopConfig().subscribe({
            next: (config) => {
                this.configSubject.next(config);
            },
            error: (err) => console.error('Error in ShopService:', err)
        });
    }

    getConfig() {
        return this.configSubject.value;
    }
}
