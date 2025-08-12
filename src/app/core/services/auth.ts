import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly isAdminSignal = signal<boolean>(false);

  readonly isAdmin = this.isAdminSignal.asReadonly();

  login(username: string, password: string): boolean {
    if (username === 'admin' && password === 'admin') {
      this.isAdminSignal.set(true);
      return true;
    }
    return false;
  }

  logout(): void {
    this.isAdminSignal.set(false);
  }
}
