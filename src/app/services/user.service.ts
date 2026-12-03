
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface User {
  id: number;
  name: string;
  email: string;
  role: 'Admin' | 'Editor' | 'User';
  status: 'Active' | 'Inactive' | 'Pending';
  registeredDate: string;
}

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private users: User[] = [
    {
      id: 1,
      name: 'John Smith',
      email: 'john.smith@example.com',
      role: 'Admin',
      status: 'Active',
      registeredDate: '2026-01-12'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah.j@example.com',
      role: 'Editor',
      status: 'Active',
      registeredDate: '2026-02-05'
    },
    {
      id: 3,
      name: 'Michael Brown',
      email: 'michael.b@example.com',
      role: 'User',
      status: 'Inactive',
      registeredDate: '2026-03-18'
    },
    {
      id: 4,
      name: 'Emily Davis',
      email: 'emily.d@example.com',
      role: 'User',
      status: 'Pending',
      registeredDate: '2026-04-22'
    },
    {
      id: 5,
      name: 'David Wilson',
      email: 'david.w@example.com',
      role: 'Editor',
      status: 'Active',
      registeredDate: '2026-05-10'
    },
    {
      id: 6,
      name: 'Olivia Taylor',
      email: 'olivia.t@example.com',
      role: 'User',
      status: 'Active',
      registeredDate: '2026-06-14'
    }
  ];

  private usersSubject = new BehaviorSubject<User[]>(this.users);

  users$: Observable<User[]> = this.usersSubject.asObservable();

  getUsers(): User[] {
    return [...this.users];
  }

  addUser(user: Omit<User, 'id'>): void {
    const newUser: User = {
      ...user,
      id: Math.max(0, ...this.users.map(u => u.id)) + 1
    };

    this.users = [...this.users, newUser];
    this.usersSubject.next(this.users);
  }

  updateUser(updatedUser: User): void {
    this.users = this.users.map(user =>
      user.id === updatedUser.id ? updatedUser : user
    );

    this.usersSubject.next(this.users);
  }

  deleteUser(id: number): void {
    this.users = this.users.filter(user => user.id !== id);
    this.usersSubject.next(this.users);
  }
}
