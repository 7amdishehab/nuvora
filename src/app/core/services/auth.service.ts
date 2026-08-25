import { HttpClient } from '@angular/common/http';
import { Injectable, computed, effect, inject, signal } from '@angular/core';
import { tap } from 'rxjs';

import { environment } from '../../../environments/environment';
import { AuthResponse, LoginRequest, User } from '../models/user.model';

const AUTH_STORAGE_KEY = 'nuvora_auth';

interface StoredAuthSession {
  user: User;
  accessToken: string;
  refreshToken: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;

  readonly user = signal<User | null>(this.readStoredSession()?.user ?? null);
  readonly token = signal<string | null>(this.readStoredSession()?.accessToken ?? null);
  readonly refreshToken = signal<string | null>(this.readStoredSession()?.refreshToken ?? null);
  readonly isAuthenticated = computed(() => Boolean(this.token() && this.user()));

  constructor() {
    effect(() => {
      const user = this.user();
      const accessToken = this.token();
      const refreshToken = this.refreshToken();

      if (!user || !accessToken || !refreshToken) {
        localStorage.removeItem(AUTH_STORAGE_KEY);
        return;
      }

      const session: StoredAuthSession = { user, accessToken, refreshToken };
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
    });
  }

  login(request: LoginRequest) {
    return this.http.post<AuthResponse>(`${this.apiUrl}/auth/login`, request).pipe(
      tap((response) => {
        const { accessToken, refreshToken, ...user } = response;
        this.user.set(user);
        this.token.set(accessToken);
        this.refreshToken.set(refreshToken);
      })
    );
  }

  logout(): void {
    this.user.set(null);
    this.token.set(null);
    this.refreshToken.set(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }

  private readStoredSession(): StoredAuthSession | null {
    const stored = localStorage.getItem(AUTH_STORAGE_KEY);

    if (!stored) {
      return null;
    }

    try {
      return JSON.parse(stored) as StoredAuthSession;
    } catch {
      localStorage.removeItem(AUTH_STORAGE_KEY);
      return null;
    }
  }
}
