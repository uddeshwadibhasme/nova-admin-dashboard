import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  email = '';
  password = '';
  rememberMe = true;
  showPassword = false;
  errorMessage = '';
  isSubmitting = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  login(): void {
    this.errorMessage = '';

    if (!this.email.trim() || !this.password) {
      this.errorMessage = 'Please enter your email and password.';
      return;
    }

    this.isSubmitting = true;

    const isAuthenticated = this.authService.login(
      this.email,
      this.password,
      this.rememberMe
    );

    if (isAuthenticated) {
      const returnUrl =
        this.route.snapshot.queryParamMap.get('returnUrl');

      const destination =
        returnUrl && returnUrl.startsWith('/') && !returnUrl.startsWith('//')
          ? returnUrl
          : '/dashboard';

      this.router.navigateByUrl(destination);
    } else {
      this.errorMessage = 'Invalid email or password. Please try again.';
      this.isSubmitting = false;
    }
  }
}