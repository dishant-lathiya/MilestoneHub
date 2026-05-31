import { Component, Input, Output, EventEmitter, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShopService } from '../../services/shop.service';

@Component({
    selector: 'app-receipt-modal',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './receipt-modal.html',
    styleUrl: './receipt-modal.css'
})
export class ReceiptModal implements OnInit {
    @Input() order: any;
    @Output() close = new EventEmitter<void>();

    shopConfig: any = null;
    private shopService = inject(ShopService);

    ngOnInit() {
        this.shopService.config$.subscribe((config: any) => {
            this.shopConfig = config;
        });
    }

    get receiptId() {
        return this.order?._id ? this.order._id.slice(-6).toUpperCase() : 'N/A';
    }

    onClose() {
        this.close.emit();
    }

    printReceipt() {
        window.print();
    }
}
