
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface Subscription {
  id: number;
  customerName: string;
  email: string;
  plan: 'Basic' | 'Pro' | 'Enterprise';
  price: number;
  billingCycle: 'Monthly' | 'Yearly';
  status: 'Active' | 'Expired' | 'Cancelled' | 'Pending';
  startDate: string;
  endDate: string;
}

@Injectable({
  providedIn: 'root'
})
export class SubscriptionService {

  private subscriptions: Subscription[] = [
    {
      id: 1,
      customerName: 'John Smith',
      email: 'john.smith@example.com',
      plan: 'Pro',
      price: 49,
      billingCycle: 'Monthly',
      status: 'Active',
      startDate: '2026-01-10',
      endDate: '2027-01-10'
    },
    {
      id: 2,
      customerName: 'Sarah Johnson',
      email: 'sarah.j@example.com',
      plan: 'Enterprise',
      price: 199,
      billingCycle: 'Yearly',
      status: 'Active',
      startDate: '2026-02-15',
      endDate: '2027-02-15'
    },
    {
      id: 3,
      customerName: 'Michael Brown',
      email: 'michael.b@example.com',
      plan: 'Basic',
      price: 19,
      billingCycle: 'Monthly',
      status: 'Expired',
      startDate: '2025-11-01',
      endDate: '2026-11-01'
    },
    {
      id: 4,
      customerName: 'Emily Davis',
      email: 'emily.d@example.com',
      plan: 'Pro',
      price: 49,
      billingCycle: 'Monthly',
      status: 'Pending',
      startDate: '2026-11-20',
      endDate: '2027-11-20'
    },
    {
      id: 5,
      customerName: 'David Wilson',
      email: 'david.w@example.com',
      plan: 'Basic',
      price: 19,
      billingCycle: 'Monthly',
      status: 'Cancelled',
      startDate: '2026-03-05',
      endDate: '2026-12-05'
    },
    {
      id: 6,
      customerName: 'Olivia Taylor',
      email: 'olivia.t@example.com',
      plan: 'Enterprise',
      price: 199,
      billingCycle: 'Yearly',
      status: 'Active',
      startDate: '2026-06-14',
      endDate: '2027-06-14'
    }
  ];

  private subscriptionSubject =
    new BehaviorSubject<Subscription[]>(this.subscriptions);

  subscriptions$: Observable<Subscription[]> =
    this.subscriptionSubject.asObservable();

  getSubscriptions(): Subscription[] {
    return [...this.subscriptions];
  }

  addSubscription(
    subscription: Omit<Subscription, 'id'>
  ): void {
    const newSubscription: Subscription = {
      ...subscription,
      id: Math.max(0, ...this.subscriptions.map(s => s.id)) + 1
    };

    this.subscriptions = [...this.subscriptions, newSubscription];
    this.subscriptionSubject.next(this.subscriptions);
  }

  updateSubscription(updated: Subscription): void {
    this.subscriptions = this.subscriptions.map(subscription =>
      subscription.id === updated.id ? updated : subscription
    );

    this.subscriptionSubject.next(this.subscriptions);
  }

  cancelSubscription(id: number): void {
    this.subscriptions = this.subscriptions.map(subscription =>
      subscription.id === id
        ? { ...subscription, status: 'Cancelled' }
        : subscription
    );

    this.subscriptionSubject.next(this.subscriptions);
  }

  deleteSubscription(id: number): void {
    this.subscriptions = this.subscriptions.filter(
      subscription => subscription.id !== id
    );

    this.subscriptionSubject.next(this.subscriptions);
  }
}
