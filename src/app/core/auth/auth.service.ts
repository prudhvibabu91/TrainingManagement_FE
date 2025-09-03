import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:7025/api/auth'; // ✅ change to your backend API
  private _token: string | null = null;

  constructor(private http: HttpClient) {}

  // Getter for token (used in interceptor)
  get token(): string | null {
    return this._token;
  }

  // Login method (used in login.ts)
  login(username: string, password: string): Observable<any> {
    return this.http.post<{ token: string }>(`${this.apiUrl}/login`, { username, password })
      .pipe(
        tap(response => {
          this._token = response.token; // ✅ save token in memory
          localStorage.setItem('authToken', response.token); // optional: persist
        })
      );
  }

  // Logout
  logout(): void {
    this._token = null;
    localStorage.removeItem('authToken');
  }

  // Check if logged in
  isLoggedIn(): boolean {
    return !!this._token || !!localStorage.getItem('authToken');
  }
}
