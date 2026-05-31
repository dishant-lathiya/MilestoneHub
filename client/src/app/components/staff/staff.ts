import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators, FormGroup } from '@angular/forms';
import { ApiService } from '../../services/api';

@Component({
    selector: 'app-staff',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    templateUrl: './staff.html',
    styleUrl: './staff.css'
})
export class Staff implements OnInit {
    users: any[] = [];
    showForm = false;
    staffForm: FormGroup;
    currentUser: any;

    private api = inject(ApiService);
    private fb = inject(FormBuilder);

    constructor() {
        this.staffForm = this.fb.group({
            name: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            password: ['', Validators.required],
            role: ['staff']
        });

        const userStr = localStorage.getItem('user');
        if (userStr) this.currentUser = JSON.parse(userStr);
    }

    ngOnInit() {
        this.loadUsers();
    }

    loadUsers() {
        this.api.getUsers().subscribe({
            next: (data) => this.users = data,
            error: (err) => console.error(err)
        });
    }

    toggleForm() {
        this.showForm = !this.showForm;
        this.staffForm.reset({ role: 'staff' });
    }

    onSubmit() {
        if (this.staffForm.invalid) return;

        this.api.registerUser(this.staffForm.value).subscribe({
            next: () => {
                this.loadUsers();
                this.toggleForm();
            },
            error: (err) => alert(err.error?.message || 'Failed to create user')
        });
    }

    deleteUser(id: string) {
        if (confirm('Are you sure you want to remove this staff member?')) {
            this.api.deleteUser(id).subscribe({
                next: () => this.loadUsers(),
                error: (err) => alert('Failed to delete user')
            });
        }
    }
}
