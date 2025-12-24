import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // This variable holds the base URL so you don't have to repeat it
  private apiUrl = 'http://localhost:5000/api/auth';

  constructor(private http: HttpClient, private router: Router) {}

  // Standard Login
  login(credentials: any) {
    return this.http.post(`${this.apiUrl}/login`, credentials);
  }

  // Consistent Signup using the apiUrl variable
  signup(user: any) {
    // Backend route is /register
    return this.http.post(`${this.apiUrl}/register`, user);
  }

  saveToken(token: string, role: string, username?: string) {
    localStorage.setItem('token', token);
    localStorage.setItem('role', role);
    if (username) {
      localStorage.setItem('username', username);
    }
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  logout() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}