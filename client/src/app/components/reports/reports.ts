import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'app-reports',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './reports.html',
    styleUrls: ['./reports.css']
})
export class Reports implements OnInit {
    reportData: any = null;
    currentDate: string = new Date().toISOString().split('T')[0];
    loading: boolean = false;

    constructor(private api: ApiService) { }

    ngOnInit() {
        this.fetchDailyReport();
    }

    fetchDailyReport() {
        this.loading = true;
        this.api.getDailyReport(this.currentDate).subscribe({
            next: (data) => {
                this.reportData = data;
                this.loading = false;
            },
            error: (err) => {
                console.error('Error fetching report:', err);
                this.loading = false;
            }
        });
    }

    refreshReports() {
        this.fetchDailyReport();
    }

    downloadReport() {
        if (!this.reportData) return;

        const headers = ['Metric', 'Count', 'Quantity', 'Amount'];
        const rows = [
            ['Supplies Received (IN)', this.reportData.in.count, this.reportData.in.quantity, this.reportData.in.amount],
            ['Sales Made (OUT)', this.reportData.out.count, this.reportData.out.quantity, this.reportData.out.amount],
            ['Net Profit', '', '', this.reportData.profit]
        ];

        const csvContent = [
            headers.join(','),
            ...rows.map(row => row.join(','))
        ].join('\n');

        const blob = new Blob([csvContent], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `daily-report-${this.currentDate}.csv`;
        a.click();
        window.URL.revokeObjectURL(url);
    }

    onDateChange(event: any) {
        this.currentDate = event.target.value;
        this.fetchDailyReport();
    }
}
