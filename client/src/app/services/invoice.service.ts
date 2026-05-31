import { Injectable } from '@angular/core';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

@Injectable({
    providedIn: 'root'
})
export class InvoiceService {

    generateInvoice(order: any) {
        const doc = new jsPDF();
        const pageWidth = doc.internal.pageSize.width;

        // --- Header / Brand ---
        doc.setFontSize(22);
        doc.setTextColor(99, 102, 241); // Indigo color
        doc.text('MILESTONEHUB', 20, 25);

        doc.setFontSize(10);
        doc.setTextColor(100);
        doc.text('INVENTORY MANAGEMENT SYSTEM', 20, 32);

        doc.setFontSize(18);
        doc.setTextColor(0);
        doc.text('TAX INVOICE', pageWidth - 20, 25, { align: 'right' });

        // --- Order Info ---
        doc.setFontSize(10);
        doc.setTextColor(150);
        doc.text('Invoice Number:', 20, 50);
        doc.setTextColor(0);
        doc.text(`#${order._id.slice(-6).toUpperCase()}`, 50, 50);

        doc.setTextColor(150);
        doc.text('Order Date:', 20, 55);
        doc.setTextColor(0);
        doc.text(new Date(order.createdAt).toLocaleDateString('en-IN'), 50, 55);

        // --- Customer Info ---
        const customerName = order.customer?.name || order.customerName || 'Walk-in Customer';
        const customerPhone = order.customer?.phone || 'N/A';
        const customerEmail = order.customer?.email || 'N/A';

        doc.setFontSize(12);
        doc.text('BILL TO:', 20, 75);
        doc.setFontSize(10);
        doc.text(customerName, 20, 82);
        doc.text(`Phone: ${customerPhone}`, 20, 87);
        doc.text(`Email: ${customerEmail}`, 20, 92);

        // --- Table ---
        const tableData = order.products.map((item: any) => [
            item.name,
            `₹${item.price.toLocaleString('en-IN')}`,
            item.quantity,
            `₹${(item.price * item.quantity).toLocaleString('en-IN')}`
        ]);

        autoTable(doc, {
            startY: 105,
            head: [['Product Description', 'Price', 'Qty', 'Total']],
            body: tableData,
            theme: 'striped',
            headStyles: { fillColor: [99, 102, 241] },
            columnStyles: {
                0: { cellWidth: 'auto' },
                1: { cellWidth: 40, halign: 'right' },
                2: { cellWidth: 20, halign: 'center' },
                3: { cellWidth: 40, halign: 'right' }
            }
        });

        // --- Summary ---
        const finalY = (doc as any).lastAutoTable.finalY + 15;

        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('Grand Total:', pageWidth - 80, finalY);
        doc.setTextColor(99, 102, 241);
        doc.text(`₹${order.totalAmount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`, pageWidth - 20, finalY, { align: 'right' });

        // --- Footer ---
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        doc.setTextColor(150);
        doc.text('Terms & Conditions:', 20, finalY + 30);
        doc.text('1. This is a computer-generated invoice.', 20, finalY + 37);
        doc.text('2. Goods once sold will not be taken back.', 20, finalY + 42);

        doc.setFontSize(12);
        doc.setTextColor(99, 102, 241);
        doc.text('Thank you for your business!', pageWidth / 2, finalY + 60, { align: 'center' });

        // Save PDF
        doc.save(`Invoice_${order._id.slice(-6)}.pdf`);
    }
}
