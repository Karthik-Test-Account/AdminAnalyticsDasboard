import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AdminGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(): boolean {
    const role = localStorage.getItem('role');
    // If user is admin allow, otherwise show message and redirect
    if (role === 'admin') return true;
    alert('Access denied — admins only. Redirecting to your home page.');
    this.router.navigate(['/home']);
    return false;
  }
}
