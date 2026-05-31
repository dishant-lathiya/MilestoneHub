import { Component, inject, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ShopService } from '../../../services/shop.service';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
  standalone: true
})
export class Sidebar implements OnInit {
  currentUser: any = null;
  shopConfig: any = null;
  private router = inject(Router);
  private shopService = inject(ShopService);

  ngOnInit() {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      this.currentUser = JSON.parse(userStr);
    }

    this.shopService.config$.subscribe((config: any) => {
      this.shopConfig = config;
    });
  }

  logout() {
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }

  get isAdmin(): boolean {
    return this.currentUser?.role === 'admin';
  }
}
