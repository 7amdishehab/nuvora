import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { environment } from '../../../environments/environment';
import { User } from '../models/user.model';
import { AuthService } from '../services/auth.service';
import { authInterceptor } from './auth.interceptor';

const api = environment.apiUrl;

describe('authInterceptor', () => {
  let http: HttpClient;
  let server: HttpTestingController;
  let auth: AuthService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor])),
        provideHttpClientTesting(),
        provideRouter([{ path: 'auth/login', children: [] }]),
      ],
    });
    http = TestBed.inject(HttpClient);
    server = TestBed.inject(HttpTestingController);
    auth = TestBed.inject(AuthService);
    auth.user.set({ id: 1 } as User);
    auth.token.set('expired');
    auth.refreshToken.set('refresh');
  });

  afterEach(() => server.verify());

  it('does not send the token with catalogue requests', () => {
    http.get(`${api}/products`).subscribe();
    const request = server.expectOne(`${api}/products`);
    expect(request.request.headers.has('Authorization')).toBe(false);
    request.flush({});
  });

  it('renews an expired token and repeats the request', () => {
    let answer: unknown;
    http.get(`${api}/auth/me`).subscribe((value) => (answer = value));
    server.expectOne(`${api}/auth/me`).flush({}, { status: 401, statusText: 'Unauthorized' });
    server.expectOne(`${api}/auth/refresh`).flush({ accessToken: 'new', refreshToken: 'next' });
    const repeated = server.expectOne(`${api}/auth/me`);
    expect(repeated.request.headers.get('Authorization')).toBe('Bearer new');
    repeated.flush({ id: 1 });
    expect(answer).toEqual({ id: 1 });
  });

  it('signs out when the token cannot be renewed', () => {
    http.get(`${api}/auth/me`).subscribe({ error: () => undefined });
    server.expectOne(`${api}/auth/me`).flush({}, { status: 401, statusText: 'Unauthorized' });
    server.expectOne(`${api}/auth/refresh`).flush({}, { status: 403, statusText: 'Forbidden' });
    expect(auth.isAuthenticated()).toBe(false);
  });
});
