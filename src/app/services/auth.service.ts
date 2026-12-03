
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly AUTH_KEY = 'nova_admin_user';

  constructor(private router: Router) {}

  login(email: string, password: string, rememberMe: boolean): boolean {

    // Demo credentials for portfolio demonstration
    const validEmail = 'admin@novaadmin.com';
    const validPassword = 'Admin@123';

    if (
      email.trim().toLowerCase() === validEmail &&
      password === validPassword
    ) {
      const user = {
        email: validEmail,
        name: 'Admin User'
      };

      const storage = rememberMe ? localStorage : sessionStorage;

      storage.setItem(this.AUTH_KEY, JSON.stringify(user));

      // Remove an old session from the other storage location
      (rememberMe ? sessionStorage : localStorage)
        .removeItem(this.AUTH_KEY);

      return true;
    }

    return false;
  }

  isLoggedIn(): boolean {
    return !!(
      localStorage.getItem(this.AUTH_KEY) ||
      sessionStorage.getItem(this.AUTH_KEY)
    );
  }

  getCurrentUser(): { email: string; name: string } | null {
    const user =
      localStorage.getItem(this.AUTH_KEY) ||
      sessionStorage.getItem(this.AUTH_KEY);

    return user ? JSON.parse(user) : null;
  }

  logout(): void {
    localStorage.removeItem(this.AUTH_KEY);
    sessionStorage.removeItem(this.AUTH_KEY);

    this.router.navigate(['/login']);
  }
}
