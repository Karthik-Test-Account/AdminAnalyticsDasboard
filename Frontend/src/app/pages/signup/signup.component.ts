import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  userData = {
    username: '',
    password: '',
    role: 'user' // Default role
  };
  errorMsg = '';

  constructor(private auth: AuthService, private router: Router) {}

  onSignup() {
    // Basic client-side validation
    if (!this.userData.username || this.userData.username.length < 3) {
      this.errorMsg = 'Username must be at least 3 characters.';
      return;
    }
    if (!this.userData.password || this.userData.password.length < 6) {
      this.errorMsg = 'Password must be at least 6 characters.';
      return;
    }
    if (!this.userData.role || (this.userData.role !== 'user' && this.userData.role !== 'admin')) {
      this.errorMsg = 'Role is required and must be user or admin.';
      return;
    }

    this.auth.signup(this.userData).subscribe({
      next: () => {
        alert('Signup successful! Please login.');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.errorMsg = err.error?.message || 'Signup failed. Try again.';
      }
    });
  }
}