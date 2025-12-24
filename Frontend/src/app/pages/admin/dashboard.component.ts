import { Component, OnInit, ElementRef, ViewChild, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { ApiService } from '../../services/api.service';
import Chart from 'chart.js/auto';

// Demo fallback analytics (used when backend returns empty data)
const DUMMY_ANALYTICS = {
  labels: ['Jul 2025', 'Aug 2025', 'Sep 2025', 'Oct 2025', 'Nov 2025', 'Dec 2025'],
  // Use realistic sales and signup numbers
  sales: [4500, 5200, 3800, 6100, 5900, 7200],
  signups: [12, 18, 15, 22, 25, 28],
  // activeUsers: count of users with isActive=true (12+18+15+22+25+28 = 120 signups, assume ~78% still active)
  activeUsers: 93,
  totalRevenue: 4500 + 5200 + 3800 + 6100 + 5900 + 7200,
  // Revenue breakdown by category for pie chart
  revenueCategories: ['Product Sales', 'Services', 'Subscriptions', 'Licensing'],
  revenueByCategory: [15400, 8200, 6500, 2700]
};

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, NavbarComponent],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit, OnDestroy {
  analyticsData: any;
  chart: any;
  revenueChart: any;
  totalSignups: number = 0;
  currentMonthSignups: number = 0;
  usingDummy: boolean = false;
  displayedActiveUsers: number = 0;
  private pollingId: any;

  @ViewChild('salesChart') salesChartRef!: ElementRef;
  @ViewChild('revenueChart') revenueChartRef!: ElementRef;

  constructor(private api: ApiService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadData();
    // Poll analytics every 10 seconds for real-time updates
    this.pollingId = setInterval(() => this.loadData(), 10000);
  }

  loadData() {
    this.api.getAnalytics().subscribe({
      next: (res: any) => {
        // If backend returns no meaningful data, fall back to demo values
        const noLabels = !res || !res.labels || !Array.isArray(res.labels) || res.labels.length === 0;
        const noSeries = res && Array.isArray(res.sales) && Array.isArray(res.signups)
          && res.sales.every((v: any) => !v) && res.signups.every((v: any) => !v);
        if (noLabels || noSeries) {
          this.analyticsData = DUMMY_ANALYTICS;
          this.usingDummy = true;
        } else {
          this.analyticsData = res;
          this.usingDummy = false;
        }
        if (res && res.signups) {
          this.totalSignups = (this.analyticsData.signups || []).reduce((a: number, b: number) => a + b, 0);
        }
        // currentMonthSignups returned from backend; if missing, derive from signups array (last element)
        if (typeof this.analyticsData.currentMonthSignups === 'number') {
          this.currentMonthSignups = this.analyticsData.currentMonthSignups;
        } else if (this.analyticsData.signups && this.analyticsData.signups.length) {
          this.currentMonthSignups = this.analyticsData.signups[this.analyticsData.signups.length - 1] || 0;
        } else {
          this.currentMonthSignups = 0;
        }
        // Compute active users and initialize charts
        this.computeActiveUsers();
      },
      error: (err) => {
        console.error('Analytics load failed', err);
        this.analyticsData = DUMMY_ANALYTICS;
        this.usingDummy = true;
        this.displayedActiveUsers = DUMMY_ANALYTICS.activeUsers;
        this.initChart(this.analyticsData);
        this.initRevenueChart(this.analyticsData);
      }
    });
  }

  computeActiveUsers() {
    this.api.getUsers().subscribe({
      next: (users: any) => {
        console.log('Users fetched:', users);
        if (!Array.isArray(users)) {
          console.warn('Users response is not an array:', users);
          this.displayedActiveUsers = 0;
          this.cdr.detectChanges();
          this.initChartsAfterActiveUsers();
          return;
        }
        const activeCount = users.filter((u: any) => u && u.isActive === true).length;
        console.log('Active users count from list:', activeCount);
        this.displayedActiveUsers = activeCount > 0 ? activeCount : 0;
        console.log('displayedActiveUsers updated to:', this.displayedActiveUsers);
        this.cdr.detectChanges();
        this.initChartsAfterActiveUsers();
      },
      error: (err: any) => {
        console.error('Failed to fetch users:', err);
        this.displayedActiveUsers = 0;
        this.cdr.detectChanges();
        this.initChartsAfterActiveUsers();
      }
    });
  }

  initChartsAfterActiveUsers() {
    setTimeout(() => {
      this.initChart(this.analyticsData);
      this.initRevenueChart(this.analyticsData);
    }, 0);
  }

  initChart(data: any) {
    if (this.chart) this.chart.destroy();
    if (!this.salesChartRef) return;

    const ctx = this.salesChartRef.nativeElement.getContext('2d');
    this.chart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: data.labels || ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
          {
            label: 'Sales ($)',
            data: data.sales || [0, 0, 0, 0, 0, 0],
            backgroundColor: 'rgba(59, 130, 246, 0.8)',
            borderColor: 'rgba(59, 130, 246, 1)',
            borderWidth: 1
          },
          {
            label: 'Signups',
            data: data.signups || [0, 0, 0, 0, 0, 0],
            backgroundColor: 'rgba(16, 185, 129, 0.8)',
            borderColor: 'rgba(16, 185, 129, 1)',
            borderWidth: 1
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: { beginAtZero: true }
        },
        plugins: {
          legend: { position: 'top' }
        }
      }
    });
  }

  initRevenueChart(data: any) {
    if (this.revenueChart) this.revenueChart.destroy();
    if (!this.revenueChartRef) return;

    const ctx = this.revenueChartRef.nativeElement.getContext('2d');
    const categories = data.revenueCategories || ['Product Sales', 'Services', 'Subscriptions', 'Licensing'];
    const revenues = data.revenueByCategory || [15400, 8200, 6500, 2700];
    const colors = [
      'rgba(59, 130, 246, 0.8)',
      'rgba(16, 185, 129, 0.8)',
      'rgba(245, 158, 11, 0.8)',
      'rgba(239, 68, 68, 0.8)'
    ];

    this.revenueChart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: categories,
        datasets: [
          {
            data: revenues,
            backgroundColor: colors,
            borderColor: colors.map(c => c.replace('0.8', '1')),
            borderWidth: 2
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'right' },
          tooltip: { callbacks: { label: (context: any) => `$${context.parsed}` } }
        }
      }
    });
  }

  ngOnDestroy() {
    if (this.pollingId) clearInterval(this.pollingId);
    if (this.chart) this.chart.destroy();
    if (this.revenueChart) this.revenueChart.destroy();
  }
}
