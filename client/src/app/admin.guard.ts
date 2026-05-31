import { inject } from '@angular/core';
import { Router } from '@angular/router';

export const adminGuard = () => {
    const router = inject(Router);
    const userStr = localStorage.getItem('user');

    if (userStr) {
        const user = JSON.parse(userStr);
        if (user.role === 'admin') {
            return true;
        }
    }

    // If not admin, redirect to orders (standard staff landing)
    router.navigate(['/orders']);
    return false;
};
