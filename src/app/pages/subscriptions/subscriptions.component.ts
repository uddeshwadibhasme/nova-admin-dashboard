
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  Subscription,
  SubscriptionService
} from '../../services/subscription.service';

@Component({
  selector: 'app-subscriptions',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './subscriptions.component.html',
  styleUrl: './subscriptions.component.scss'
})
export class SubscriptionsComponent implements OnInit {

  subscriptions: Subscription[] = [];

  searchText = '';
  selectedStatus = 'All';
  selectedPlan = 'All';

  currentPage = 1;
  pageSize = 5;

  isModalOpen = false;
  isEditing = false;

  formSubscription: Subscription = this.getEmptySubscription();

  constructor(
    private subscriptionService: SubscriptionService
  ) {}

  ngOnInit(): void {
    this.subscriptionService.subscriptions$.subscribe(data => {
      this.subscriptions = data;
      this.adjustCurrentPage();
    });
  }

  get filteredSubscriptions(): Subscription[] {
    const search = this.searchText.trim().toLowerCase();

    return this.subscriptions.filter(subscription => {
      const matchesSearch =
        subscription.customerName.toLowerCase().includes(search) ||
        subscription.email.toLowerCase().includes(search);

      const matchesStatus =
        this.selectedStatus === 'All' ||
        subscription.status === this.selectedStatus;

      const matchesPlan =
        this.selectedPlan === 'All' ||
        subscription.plan === this.selectedPlan;

      return matchesSearch && matchesStatus && matchesPlan;
    });
  }

  get paginatedSubscriptions(): Subscription[] {
    const start = (this.currentPage - 1) * this.pageSize;

    return this.filteredSubscriptions.slice(
      start,
      start + this.pageSize
    );
  }

  get totalPages(): number {
    return Math.max(
      1,
      Math.ceil(this.filteredSubscriptions.length / this.pageSize)
    );
  }

  get pageNumbers(): number[] {
    return Array.from(
      { length: this.totalPages },
      (_, index) => index + 1
    );
  }

  get startRecord(): number {
    return this.filteredSubscriptions.length === 0
      ? 0
      : (this.currentPage - 1) * this.pageSize + 1;
  }

  get endRecord(): number {
    return Math.min(
      this.currentPage * this.pageSize,
      this.filteredSubscriptions.length
    );
  }

  get totalSubscriptions(): number {
    return this.subscriptions.length;
  }

  get activeSubscriptions(): number {
    return this.subscriptions.filter(
      item => item.status === 'Active'
    ).length;
  }

  get expiredSubscriptions(): number {
    return this.subscriptions.filter(
      item => item.status === 'Expired'
    ).length;
  }

  get monthlyRevenue(): number {
    return this.subscriptions
      .filter(item => item.status === 'Active')
      .reduce((total, item) => {
        return total + (
          item.billingCycle === 'Yearly'
            ? item.price / 12
            : item.price
        );
      }, 0);
  }

  onFiltersChange(): void {
    this.currentPage = 1;
  }

  openAddModal(): void {
    this.isEditing = false;
    this.formSubscription = this.getEmptySubscription();
    this.isModalOpen = true;
  }

  openEditModal(subscription: Subscription): void {
    this.isEditing = true;
    this.formSubscription = { ...subscription };
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.formSubscription = this.getEmptySubscription();
  }

  onPlanChange(): void {
    const prices: Record<Subscription['plan'], number> = {
      Basic: 19,
      Pro: 49,
      Enterprise: 199
    };

    this.formSubscription.price =
      prices[this.formSubscription.plan];
  }

  saveSubscription(): void {
    const customerName = this.formSubscription.customerName.trim();
    const email = this.formSubscription.email.trim().toLowerCase();

    if (!customerName || !email || this.formSubscription.price <= 0) {
      return;
    }

    const duplicateEmail = this.subscriptions.some(item =>
      item.email.toLowerCase() === email &&
      item.id !== this.formSubscription.id
    );

    if (duplicateEmail) {
      alert('This customer already has a subscription in this demo.');
      return;
    }

    const subscriptionData = {
      ...this.formSubscription,
      customerName,
      email
    };

    if (this.isEditing) {
      this.subscriptionService.updateSubscription(subscriptionData);
    } else {
      const { id, ...newSubscription } = subscriptionData;
      this.subscriptionService.addSubscription(newSubscription);
    }

    this.closeModal();
  }

  cancelSubscription(subscription: Subscription): void {
    if (subscription.status === 'Cancelled') {
      return;
    }

    const confirmed = window.confirm(
      `Cancel the subscription for ${subscription.customerName}?`
    );

    if (confirmed) {
      this.subscriptionService.cancelSubscription(subscription.id);
    }
  }

  deleteSubscription(subscription: Subscription): void {
    const confirmed = window.confirm(
      `Permanently delete the subscription for ${subscription.customerName}?`
    );

    if (confirmed) {
      this.subscriptionService.deleteSubscription(subscription.id);
    }
  }

  changePage(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
    }
  }

  adjustCurrentPage(): void {
    if (this.currentPage > this.totalPages) {
      this.currentPage = this.totalPages;
    }
  }

  private getEmptySubscription(): Subscription {
    const today = new Date();
    const nextYear = new Date(today);
    nextYear.setFullYear(today.getFullYear() + 1);

    return {
      id: 0,
      customerName: '',
      email: '',
      plan: 'Basic',
      price: 19,
      billingCycle: 'Monthly',
      status: 'Active',
      startDate: today.toISOString().split('T')[0],
      endDate: nextYear.toISOString().split('T')[0]
    };
  }
}
