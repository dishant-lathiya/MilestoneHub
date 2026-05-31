import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ApiService } from '../../../services/api';

@Component({
  selector: 'app-supplier-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './supplier-form.html',
  styleUrl: './supplier-form.css'
})
export class SupplierForm {
  supplierForm: FormGroup;
  isEditMode = false;
  supplierId: string | null = null;
  loading = false;
  error = '';

  private fb = inject(FormBuilder);
  private apiService = inject(ApiService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  constructor() {
    this.supplierForm = this.fb.group({
      name: ['', Validators.required],
      contactPerson: [''],
      email: ['', [Validators.email]],
      phone: [''],
      address: ['']
    });

    this.route.paramMap.subscribe(params => {
      this.supplierId = params.get('id');
      if (this.supplierId) {
        this.isEditMode = true;
        this.loadSupplier(this.supplierId);
      }
    });
  }

  loadSupplier(id: string) {
    this.loading = true;
    this.apiService.getSupplier(id).subscribe({
      next: (data) => {
        this.supplierForm.patchValue(data);
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load supplier';
        this.loading = false;
      }
    });
  }

  onSubmit() {
    if (this.supplierForm.invalid) return;

    this.loading = true;
    const supplierData = this.supplierForm.value;

    const request$ = this.isEditMode && this.supplierId
      ? this.apiService.updateSupplier(this.supplierId, supplierData)
      : this.apiService.createSupplier(supplierData);

    request$.subscribe({
      next: () => {
        this.loading = false;
        this.router.navigate(['/suppliers']);
      },
      error: (err) => {
        this.error = err.error?.message || 'Something went wrong';
        this.loading = false;
      }
    });
  }

  onCancel() {
    this.router.navigate(['/suppliers']);
  }
}
