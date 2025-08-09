import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoggedInUser, LoginToken, User } from '../../types/user.type';
import { signal } from '@angular/core';
import { toObservable } from '@angular/core/rxjs-interop';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private isAuthenticated = signal<boolean>(false);
  private loggedInUserInfo = signal<LoggedInUser>({} as LoggedInUser);
  private autoLogoutTimer: any;
  private authToken!: string;

  constructor(private http: HttpClient) {
    this.synchronousRestoreSession();
    this.loadToken();
    this.restoreUserFromLocalStorage();
  }

  private synchronousRestoreSession(): void {
    // Synchronously set signals before any async code runs (for guards)
    if (typeof window !== 'undefined' && window.localStorage) {
      const token = localStorage.getItem('token');
      const expiry = localStorage.getItem('expiry');
      let email = localStorage.getItem('email');
      if (!email) email = localStorage.getItem('userEmail') || '';
      if (token && expiry && new Date(expiry) > new Date() && email) {
        this.isAuthenticated.set(true);
        this.loggedInUserInfo.set({
          firstName: localStorage.getItem('firstName') || '',
          lastName: localStorage.getItem('lastName') || '',
          address: localStorage.getItem('address') || '',
          city: localStorage.getItem('city') || '',
          state: localStorage.getItem('state') || '',
          pin: localStorage.getItem('pin') || '',
          email: email,
        });
        this.authToken = token;
      } else {
        this.isAuthenticated.set(false);
        this.loggedInUserInfo.set({} as LoggedInUser);
        this.authToken = '';
      }
    }
  }

  private restoreUserFromLocalStorage(): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      const token = localStorage.getItem('token');
      const expiry = localStorage.getItem('expiry');
      if (token && expiry && new Date(expiry) > new Date()) {
        // Restore user info
        let email = localStorage.getItem('email');
        // Fallback: try userEmail if email is not set (handle legacy data)
        if (!email) email = localStorage.getItem('userEmail') || '';
        const user: LoggedInUser = {
          firstName: localStorage.getItem('firstName') || '',
          lastName: localStorage.getItem('lastName') || '',
          address: localStorage.getItem('address') || '',
          city: localStorage.getItem('city') || '',
          state: localStorage.getItem('state') || '',
          pin: localStorage.getItem('pin') || '',
          email: email,
        };
        this.loggedInUserInfo.set(user);
        // Always ensure localStorage has 'email' key for consistency
        if (email) localStorage.setItem('email', email);
        this.isAuthenticated.set(true);
        this.authToken = token;
      } else {
        this.isAuthenticated.set(false);
        this.loggedInUserInfo.set({} as LoggedInUser);
        this.authToken = '';
      }
    }
  }

  get isUserAuthenticated(): boolean {
    return this.isAuthenticated();
  }
  get isUserAuthenticated$(): Observable<boolean> {
    return toObservable(this.isAuthenticated);
  }
  get loggedInUser$(): Observable<LoggedInUser> {
    return toObservable(this.loggedInUserInfo);
  }
  get loggedInUser(): LoggedInUser {
    return this.loggedInUserInfo();
  }
  get token(): string{
    return this.authToken;
  }



  createUser(user: User): Observable<any> {
    const url: string = 'http://localhost:5001/users/signup';
    return this.http.post(url, user);
  }

  login(email: string, password: string): Observable<any> {
    const url: string = 'http://localhost:5001/users/login';
    return this.http.post(url, { email: email, password: password });
  }

  activateToken(token: LoginToken): void {
    token.expireInSeconds = 1000; // for testing, remove or set properly in production
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.setItem('token', token.token);
      localStorage.setItem(
        'expiry',
        new Date(Date.now() + token.expireInSeconds * 1000).toISOString()
      );
      localStorage.setItem('firstName', token.user.firstName || '');
      localStorage.setItem('lastName', token.user.lastName || '');
      localStorage.setItem('address', token.user.address || '');
      localStorage.setItem('city', token.user.city || '');
      localStorage.setItem('state', token.user.state || '');
      localStorage.setItem('pin', token.user.pin || '');
      localStorage.setItem('email', token.user.email || '');
    }
    this.isAuthenticated.set(true);
    this.loggedInUserInfo.set(token.user);
    this.setAutoLogoutTimer(token.expireInSeconds * 1000);
    this.authToken = token.token;
  }

  logout(): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      localStorage.clear();
    }
    this.isAuthenticated.set(false);
    this.loggedInUserInfo.set({} as LoggedInUser);
    clearTimeout(this.autoLogoutTimer);
  }

  private setAutoLogoutTimer(duration: number): void {
    clearTimeout(this.autoLogoutTimer);
    this.autoLogoutTimer = setTimeout(() => {
      this.logout();
    }, duration);
  }

  loadToken(): void {
    if (typeof window !== 'undefined' && window.localStorage) {
      const token = localStorage.getItem('token');
      const expiry = localStorage.getItem('expiry');
      console.log('Loading token:', token, 'expiry:', expiry);
      if (!token || !expiry) return;
      const expiresIn = new Date(expiry).getTime() - Date.now();
      if (expiresIn > 0) {
        const user: LoggedInUser = {
          firstName: localStorage.getItem('firstName') || '',
          lastName: localStorage.getItem('lastName') || '',
          address: localStorage.getItem('address') || '',
          city: localStorage.getItem('city') || '',
          state: localStorage.getItem('state') || '',
          pin: localStorage.getItem('pin') || '',
          email: localStorage.getItem('email') || '',

        };
        console.log('Loaded user from localStorage:', user);
        this.isAuthenticated.set(true);
        this.loggedInUserInfo.set(user);
        this.setAutoLogoutTimer(expiresIn);
        this.authToken = token;
      } else {
        this.logout();
      }
    }
  }
}

