
import { Component, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {
  @Input() isOpen = false;

  menuItems = [
    { label: 'Dashboard', icon: 'bi-grid-1x2-fill', route: '/dashboard' },
    { label: 'Users', icon: 'bi-people-fill', route: '/users' },
    { label: 'Subscriptions', icon: 'bi-credit-card-fill', route: '/subscriptions' },
    { label: 'Reports', icon: 'bi-bar-chart-fill', route: '/reports' },
    { label: 'Settings', icon: 'bi-gear-fill', route: '/settings' }
  ];
}
