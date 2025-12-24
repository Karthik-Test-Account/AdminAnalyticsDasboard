import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient) {}

  // Helper to attach the JWT Token from localStorage
  private getAuthHeaders() {
    const token = localStorage.getItem('token');
    return {
      headers: new HttpHeaders().set('Authorization', `Bearer ${token}`)
    };
  }

  getAnalytics() {
    // Adding headers fixes the 403 Forbidden error
    return this.http.get(`${this.baseUrl}/analytics/data`, this.getAuthHeaders());
  }

  getUsers() {
    // Required to populate the User Management Controls table
    return this.http.get(`${this.baseUrl}/auth/users`, this.getAuthHeaders());
  }

  // Admin-only: delete user
  deleteUser(id: string) {
    return this.http.delete(`${this.baseUrl}/auth/users/${id}`, this.getAuthHeaders());
  }

  // Admin-only: update user (toggle active / change role)
  updateUser(id: string, data: any) {
    return this.http.put(`${this.baseUrl}/auth/users/${id}`, data, this.getAuthHeaders());
  }
}