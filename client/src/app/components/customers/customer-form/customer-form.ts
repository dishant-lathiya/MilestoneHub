import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ApiService } from '../../../services/api';

@Component({
  selector: 'app-customer-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './customer-form.html',
  styleUrl: './customer-form.css'
})
export class CustomerForm {
  customerForm: FormGroup;
  isEditMode = false;
  customerId: string | null = null;
  loading = false;
  error = '';

  private fb = inject(FormBuilder);
  private apiService = inject(ApiService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  constructor() {
    this.customerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.email]],
      phone: [''],
      address: ['']
    });

    this.route.paramMap.subscribe(params => {
      this.customerId = params.get('id');
      if (this.customerId) {
        this.isEditMode = true;
        this.loadCustomer(this.customerId);
      }
    });
  }

  loadCustomer(id: string) {
    this.loading = true;
    this.apiService.getCustomer(id).subscribe({
      next: (customer) => {
        this.customerForm.patchValue(customer);
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load customer';
        this.loading = false;
      }
    });
  }

  onSubmit() {
    if (this.customerForm.invalid) return;

    this.loading = true;
    const customerData = this.customerForm.value;

    const request$ = this.isEditMode && this.customerId
      ? this.apiService.updateCustomer(this.customerId, customerData)
      : this.apiService.createCustomer(customerData);

    request$.subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/customers']);
      },
      error: (err) => {
        this.error = err.error?.message || 'Something went wrong';
        this.loading = false;
      }
    });
  }

  onCancel() {
    this.router.navigate(['/customers']);
  }
}
