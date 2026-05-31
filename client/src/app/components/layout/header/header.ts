import { Component, OnInit, HostListener, ElementRef, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../services/api';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
  standalone: true
})
export class HeaderComponent implements OnInit {
  notifications: any[] = [];
  unreadCount: number = 0;
  showDropdown: boolean = false;

  private api = inject(ApiService);
  private eRef = inject(ElementRef);

  ngOnInit() {
    this.fetchNotifications();
    // Poll every minute
    setInterval(() => this.fetchNotifications(), 60000);
  }

  fetchNotifications() {
    this.api.getNotifications().subscribe({
      next: (data) => {
        this.notifications = data;
        this.unreadCount = data.length;
      },
      error: (err) => console.error('Error fetching notifications:', err)
    });
  }

  toggleDropdown() {
    this.showDropdown = !this.showDropdown;
  }

  @HostListener('document:click', ['$event'])
  clickout(event: any) {
    if (!this.eRef.nativeElement.contains(event.target)) {
      this.showDropdown = false;
    }
  }
}
