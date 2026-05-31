import { Component, inject } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { Sidebar } from './components/layout/sidebar/sidebar';
import { HeaderComponent } from './components/layout/header/header';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Sidebar, HeaderComponent, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
  standalone: true
})
export class AppComponent {
  title = 'Inventory Management System';
  private router = inject(Router);

  isLoginPage(): boolean {
    return this.router.url === '/login';
  }
}
