
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { User, UserService } from '../../services/user.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss'
})
export class UsersComponent implements OnInit {

  users: User[] = [];

  searchText = '';
  selectedStatus = 'All';
  currentPage = 1;
  pageSize = 5;

  isModalOpen = false;
  isEditing = false;

  formUser: User = this.getEmptyUser();

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.userService.users$.subscribe(users => {
      this.users = users;
      this.adjustCurrentPage();
    });
  }

  get filteredUsers(): User[] {
    const search = this.searchText.trim().toLowerCase();

    return this.users.filter(user => {
      const matchesSearch =
        user.name.toLowerCase().includes(search) ||
        user.email.toLowerCase().includes(search);

      const matchesStatus =
        this.selectedStatus === 'All' ||
        user.status === this.selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }

  get paginatedUsers(): User[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredUsers.slice(start, start + this.pageSize);
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filteredUsers.length / this.pageSize));
  }

  get startRecord(): number {
    return this.filteredUsers.length === 0
      ? 0
      : (this.currentPage - 1) * this.pageSize + 1;
  }

  get endRecord(): number {
    return Math.min(
      this.currentPage * this.pageSize,
      this.filteredUsers.length
    );
  }

  get activeUsers(): number {
    return this.users.filter(user => user.status === 'Active').length;
  }

  get inactiveUsers(): number {
    return this.users.filter(user => user.status === 'Inactive').length;
  }

  get pendingUsers(): number {
    return this.users.filter(user => user.status === 'Pending').length;
  }

  onSearchChange(): void {
    this.currentPage = 1;
  }

  onStatusChange(): void {
    this.currentPage = 1;
  }

  openAddModal(): void {
    this.isEditing = false;
    this.formUser = this.getEmptyUser();
    this.isModalOpen = true;
  }

  openEditModal(user: User): void {
    this.isEditing = true;
    this.formUser = { ...user };
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.formUser = this.getEmptyUser();
  }

  saveUser(): void {
    const name = this.formUser.name.trim();
    const email = this.formUser.email.trim().toLowerCase();

    if (!name || !email) {
      return;
    }

    const duplicateEmail = this.users.some(user =>
      user.email.toLowerCase() === email &&
      user.id !== this.formUser.id
    );

    if (duplicateEmail) {
      alert('A user with this email address already exists.');
      return;
    }

    if (this.isEditing) {
      this.userService.updateUser({
        ...this.formUser,
        name,
        email
      });
    } else {
      const { id, ...newUser } = this.formUser;
      this.userService.addUser({
        ...newUser,
        name,
        email
      });
    }

    this.closeModal();
  }

  deleteUser(user: User): void {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${user.name}?`
    );

    if (confirmed) {
      this.userService.deleteUser(user.id);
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

  private getEmptyUser(): User {
    return {
      id: 0,
      name: '',
      email: '',
      role: 'User',
      status: 'Active',
      registeredDate: new Date().toISOString().split('T')[0]
    };
  }
  
  get pageNumbers(): number[] {
  return Array.from({ length: this.totalPages }, (_, i) => i + 1);
}
}
