// auth.service.ts (simplified)
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { tap } from 'rxjs/operators';

@Injectable({providedIn: 'root'})
export class AuthService {
  api = 'http://localhost:5000';
  token: string | null = null;

  constructor(private http: HttpClient){}

  login(username: string, password: string) {
    return this.http.post<{token: string}>(`${this.api}/login`, {username, password})
      .pipe(
        tap(response => {
          if (response.token) {
            this.setToken(response.token);
          }
        })
      );
  }

  register(username: string, password: string) {
    return this.http.post(`${this.api}/register`, {username, password});
  }

  getUsers() {
    const headers = { 'Authorization': `Bearer ${this.getToken()}` };
    return this.http.get(`${this.api}/users`, { headers });
  }

  deleteUser(id: number) {
    const headers = { 'Authorization': `Bearer ${this.getToken()}` };
    return this.http.delete(`${this.api}/users/${id}`, { headers });
  }

  addUser(user: {name: string, password: string}) {
    const headers = { 'Authorization': `Bearer ${this.getToken()}` };
    return this.http.post(`${this.api}/users`, user, { headers });
  }

  updateUser(user: {id: number, name: string, password: string}) {
    const headers = { 'Authorization': `Bearer ${this.getToken()}` };
    return this.http.put(`${this.api}/users/${user.id}`, user, { headers });
  }
  isloggedIn() {
    return !!this.getToken();
  }

  logout() {
    this.token = null;
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem('jwt');
    }
  }
  
  setToken(t: string) { 
    this.token = t; 
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem('jwt', t);
    }
  }
  
  getToken() { 
    return this.token || (typeof localStorage !== 'undefined' ? localStorage.getItem('jwt') : null);
  }
}
