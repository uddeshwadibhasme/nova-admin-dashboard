
export interface DashboardStat {
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  icon: string;
  description: string;
}

export interface Transaction {
  customer: string;
  email: string;
  date: string;
  amount: string;
  status: 'Completed' | 'Pending' | 'Failed';
}

export interface Activity {
  title: string;
  description: string;
  time: string;
  icon: string;
}

import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  getStats(): DashboardStat[] {
    return [
      {
        title: 'Total Users',
        value: '12,480',
        change: '+12.8%',
        trend: 'up',
        icon: 'bi-people',
        description: 'Compared to last month'
      },
      {
        title: 'Active Subscriptions',
        value: '8,642',
        change: '+8.2%',
        trend: 'up',
        icon: 'bi-credit-card',
        description: 'Compared to last month'
      },
      {
        title: 'Total Revenue',
        value: '$48,290',
        change: '+15.4%',
        trend: 'up',
        icon: 'bi-wallet2',
        description: 'Compared to last month'
      },
      {
        title: 'Monthly Growth',
        value: '24.6%',
        change: '-2.1%',
        trend: 'down',
        icon: 'bi-graph-up-arrow',
        description: 'Compared to last month'
      }
    ];
  }

  getTransactions(): Transaction[] {
    return [
      {
        customer: 'Olivia Rhye',
        email: 'olivia@example.com',
        date: 'Dec 03, 2026',
        amount: '$249.00',
        status: 'Completed'
      },
      {
        customer: 'Phoenix Baker',
        email: 'phoenix@example.com',
        date: 'Dec 02, 2026',
        amount: '$129.00',
        status: 'Pending'
      },
      {
        customer: 'Lana Steiner',
        email: 'lana@example.com',
        date: 'Dec 02, 2026',
        amount: '$399.00',
        status: 'Completed'
      },
      {
        customer: 'Demi Wilkinson',
        email: 'demi@example.com',
        date: 'Dec 01, 2026',
        amount: '$89.00',
        status: 'Failed'
      },
      {
        customer: 'Candice Wu',
        email: 'candice@example.com',
        date: 'Nov 30, 2026',
        amount: '$199.00',
        status: 'Completed'
      }
    ];
  }

  getActivities(): Activity[] {
    return [
      {
        title: 'New user registered',
        description: 'Olivia Rhye created an account',
        time: '5 minutes ago',
        icon: 'bi-person-plus'
      },
      {
        title: 'Subscription renewed',
        description: 'Phoenix Baker renewed Pro plan',
        time: '25 minutes ago',
        icon: 'bi-arrow-repeat'
      },
      {
        title: 'Payment received',
        description: 'Payment of $249.00 received',
        time: '1 hour ago',
        icon: 'bi-cash-coin'
      },
      {
        title: 'New subscription',
        description: 'Lana Steiner subscribed to Business',
        time: '3 hours ago',
        icon: 'bi-credit-card'
      }
    ];
  }
}
