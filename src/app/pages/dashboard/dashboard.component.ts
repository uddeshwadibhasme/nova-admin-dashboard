
import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  Chart,
  ChartConfiguration,
  registerables
} from 'chart.js';

import {
  DashboardService,
  DashboardStat,
  Transaction,
  Activity
} from '../../services/dashboard.service';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements AfterViewInit, OnDestroy {

  @ViewChild('revenueCanvas')
  revenueCanvas!: ElementRef<HTMLCanvasElement>;

  @ViewChild('usersCanvas')
  usersCanvas!: ElementRef<HTMLCanvasElement>;

  stats: DashboardStat[] = [];
  transactions: Transaction[] = [];
  activities: Activity[] = [];

  private revenueChart?: Chart;
  private usersChart?: Chart;

  constructor(private dashboardService: DashboardService) {
    this.stats = this.dashboardService.getStats();
    this.transactions = this.dashboardService.getTransactions();
    this.activities = this.dashboardService.getActivities();
  }

  ngAfterViewInit(): void {
    this.createRevenueChart();
    this.createUsersChart();
  }

  createRevenueChart(): void {
    const config: ChartConfiguration<'line'> = {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
          'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [{
          label: 'Revenue',
          data: [12500, 14800, 13900, 18500, 17200, 21300,
            19800, 24500, 22800, 28900, 31500, 36200],
          borderColor: '#2563eb',
          backgroundColor: 'rgba(37, 99, 235, 0.10)',
          fill: true,
          tension: 0.4,
          pointRadius: 3,
          pointHoverRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: { color: '#eef2f7' },
            ticks: {
              callback: (value) => '$' + Number(value).toLocaleString()
            }
          },
          x: {
            grid: { display: false }
          }
        }
      }
    };

    this.revenueChart = new Chart(this.revenueCanvas.nativeElement, config);
  }

  createUsersChart(): void {
    const config: ChartConfiguration<'bar'> = {
      type: 'bar',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
          'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [{
          label: 'New Users',
          data: [420, 510, 480, 620, 710, 680, 850, 790, 920, 1050, 1180, 1320],
          backgroundColor: '#14b8a6',
          borderRadius: 6,
          maxBarThickness: 24
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: { color: '#eef2f7' }
          },
          x: {
            grid: { display: false }
          }
        }
      }
    };

    this.usersChart = new Chart(this.usersCanvas.nativeElement, config);
  }

  ngOnDestroy(): void {
    this.revenueChart?.destroy();
    this.usersChart?.destroy();
  }
}
