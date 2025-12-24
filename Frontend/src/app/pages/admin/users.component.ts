import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../services/api.service';
import { NavbarComponent } from '../../components/navbar/navbar.component';

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent],
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {
  users: any[] = [];
  loading = false;
  error = '';

  constructor(private api: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    console.log('UsersComponent initialized');
    this.loadUsers();
  }

  loadUsers() {
    this.loading = true;
    this.error = '';
    console.log('Loading users...');
    
    this.api.getUsers().subscribe({
      next: (res: any) => {
        console.log('Users fetched:', res);
        this.users = res && Array.isArray(res) ? res : [];
        this.loading = false;
        this.cdr.detectChanges();
        
        if (this.users.length === 0) {
          this.error = 'No users found. Create new users via signup.';
        }
      },
      error: (err: any) => {
        console.error('Error fetching users:', err);
        this.error = err.error?.message || 'Could not load users. Make sure backend is running.';
        this.users = [];
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  toggleActive(user: any) {
    const updated = { isActive: !user.isActive };
    this.api.updateUser(user._id, updated).subscribe({
      next: (res: any) => {
        user.isActive = res.isActive;
        this.cdr.detectChanges();
        console.log(`User ${user.username} updated to ${res.isActive ? 'Active' : 'Inactive'}`);
      },
      error: (err: any) => {
        console.error('Toggle active error:', err);
        alert('Update failed: ' + (err.error?.message || 'Unknown error'));
      }
    });
  }

  deleteUser(user: any) {
    if (!confirm(`Delete user ${user.username}?`)) return;
    this.api.deleteUser(user._id).subscribe({
      next: () => {
        // Remove user from array and trigger change detection
        this.users = this.users.filter(u => u._id !== user._id);
        this.cdr.detectChanges();
        console.log(`User ${user.username} deleted`);
        alert(`User ${user.username} has been deleted successfully.`);
      },
      error: (err: any) => {
        console.error('Delete error:', err);
        alert('Delete failed: ' + (err.error?.message || 'Unknown error'));
      }
    });
  }
}
