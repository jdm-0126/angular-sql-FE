import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from './services/user.service';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'angular-sql-app';
  users: any[] = [];
  username = "";
  password = "";

  constructor(public authService: AuthService) { }

  ngOnInit() {
    if (this.authService.isloggedIn()) {
      this.loadUsers();
    }
    else {
      this.logout();
    }
  }

  loadUsers() {
    this.authService.getUsers().subscribe((user: any) => {
      this.users = user;
    });
  }

  addUser() {
    if (this.username && this.password) {
      this.authService.addUser({ name: this.username, password: this.password }).subscribe(() => this.loadUsers());
      this.username = "";
      this.password = "";
    }
  }

  deleteUser(id: number) {
    this.authService.deleteUser(id).subscribe(() => this.loadUsers());
  }

  login() {
    if (!this.username || !this.password) {
      alert('Please enter both username and password');
      return;
    }

    console.log('Attempting login with:', { username: this.username, password: '***' });

    this.authService.login(this.username, this.password).subscribe({
      next: (response) => {
        console.log('Login response:', response);
        alert('Login successful!');
        this.loadUsers();
        this.username = "";
        this.password = "";
      },
      error: (error) => {
        console.error('Login error details:', error);
        if (error.error && error.error.message) {
          alert(`Login failed: ${error.error.message}`);
        } else {
          alert('Login failed!');
        }
      }
    });
  }

  logout() {
    this.authService.logout();
    this.users = [];
    console.log('Logged out successfully!');
  }
}
