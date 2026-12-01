import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);

  currentUser = signal<{ email: string } | null>(null);

  checkSession() {
    return this.http.get<{ email: string }>('/mock-api/me', {
      withCredentials: true
    }).pipe(
      map(user => {
        this.currentUser.set(user);
        return true;
      }),
      catchError(() => {
        this.currentUser.set(null);
        return of(false);
      })
    );
  }
}
