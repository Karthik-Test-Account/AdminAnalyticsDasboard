import { Component, OnInit, ElementRef, ViewChild, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { ApiService } from '../../services/api.service'; // Ensure this points to .service
import Chart from 'chart.js/auto';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  // Ensure NavbarComponent is spelled exactly as it is exported in its own file
  imports: [CommonModule, NavbarComponent], 
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  private pollingId: any;
  analyticsData: any;
  users: any[] = [];
  chart: any;
  totalSignups: number=0;
  accessError = '';

  @ViewChild('salesChart') salesChartRef!: ElementRef;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadData();
    this.loadUsers();
    // Poll analytics every 10 seconds
    this.pollingId = setInterval(() => this.loadData(), 10000);
  }

  loadData() {
    this.api.getAnalytics().subscribe({
      next: (res: any) => {
        this.accessError = '';
        this.analyticsData = res;
        // Calculate the total signups (sum of the last 6 months)
        if (Array.isArray(res.signups)) {
          this.totalSignups = res.signups.reduce((a: number, b: number) => a + b, 0);
        } else {
          this.totalSignups = 0;
        }
        // initialize chart using server-provided labels/data
        setTimeout(() => this.initChart(res), 0);
      },
      error: (err) => {
        console.error('Could not load analytics', err);
        // If backend returns 403, show friendly message to the user
        if (err?.status === 403) {
          this.accessError = 'User cannot access — it can be accessed by admin only.';
        }
      }
    });
  }

  loadUsers() {
  this.api.getUsers().subscribe({
    next: (res: any) => {
      this.users = res; // This will now populate the table
    },
    error: (err) => console.error("User fetch failed", err)
  });
}

  initChart(data: any) {
    if (this.chart) this.chart.destroy();
    if (!this.salesChartRef) return;

    const ctx = this.salesChartRef.nativeElement.getContext('2d');
    const labels = data.labels || ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    const salesData = Array.isArray(data.sales) ? data.sales : [0,0,0,0,0,0];
    const signupsData = Array.isArray(data.signups) ? data.signups : [0,0,0,0,0,0];

    this.chart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Sales',
            data: salesData,
            backgroundColor: 'rgba(59, 130, 246, 0.8)'
          },
          {
            label: 'Signups',
            data: signupsData,
            backgroundColor: 'rgba(16, 185, 129, 0.8)'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    });
  }

  ngOnDestroy() {
    if (this.pollingId) clearInterval(this.pollingId);
    if (this.chart) this.chart.destroy();
  }
}