
import { Component, EventEmitter, Output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
@Component({
  selector: 'app-header',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {

  @Output() menuToggle = new EventEmitter<void>();

  currentDate = new Date();
  currentPage = 'Dashboard';
  toggleMenu(): void {
    this.menuToggle.emit();
  }

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    this.updateBreadcrumb(this.router.url);

    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd)
      )
      .subscribe((event: NavigationEnd) => {
        this.updateBreadcrumb(event.urlAfterRedirects);
      });

  }


  private updateBreadcrumb(url: string): void {

    const currentRoute = url.split('?')[0].split('#')[0];

    const pageNames: Record<string, string> = {
      '/dashboard': 'Dashboard',
      '/users': 'Users',
      '/subscriptions': 'Subscriptions',
      '/reports': 'Reports',
      '/settings': 'Settings'
    };

    this.currentPage = pageNames[currentRoute] || 'Dashboard';
  }


  logout(): void {
    this.authService.logout();
  }

  get currentUser() {
    return this.authService.getCurrentUser();
  }
}
