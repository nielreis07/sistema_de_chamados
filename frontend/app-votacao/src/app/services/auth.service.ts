import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';

interface AuthResponse {
    access_token: string;
    token_type: string;
    user: any;
}

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl = environment.apiUrl;
    private tokenKey = 'auth_token';
    private userKey = 'auth_user';

    private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.hasToken());
    public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

    private currentUserSubject = new BehaviorSubject<any>(this.getUserFromStorage());
    public currentUser$ = this.currentUserSubject.asObservable();

    constructor(private http: HttpClient, private router: Router) { }

    private hasToken(): boolean {
        return !!localStorage.getItem(this.tokenKey);
    }

    private getUserFromStorage(): any {
        const user = localStorage.getItem(this.userKey);
        return user ? JSON.parse(user) : null;
    }

    async register(name: string, email: string, password: string, password_confirmation: string): Promise<void> {
        const response = await firstValueFrom(
            this.http.post<AuthResponse>(`${this.apiUrl}/auth/register`, {
                name,
                email,
                password,
                password_confirmation
            })
        );

        this.saveAuthData(response);
    }

    async login(email: string, password: string): Promise<void> {
        const response = await firstValueFrom(
            this.http.post<AuthResponse>(`${this.apiUrl}/auth/login`, {
                email,
                password
            })
        );

        this.saveAuthData(response);
    }

    async logout(): Promise<void> {
        try {
            if (this.hasToken()) {
                await firstValueFrom(
                    this.http.post(`${this.apiUrl}/auth/logout`, {})
                );
            }
        } catch (error) {
            console.error('Erro ao fazer logout:', error);
        } finally {
            this.clearAuthData();
            this.router.navigate(['/login']);
        }
    }

    async verifyToken(): Promise<boolean> {
        if (!this.hasToken()) {
            return false;
        }

        try {
            const response = await firstValueFrom(
                this.http.get<{ user: any }>(`${this.apiUrl}/auth/user`)
            );

            if (response.user) {
                localStorage.setItem(this.userKey, JSON.stringify(response.user));
                this.currentUserSubject.next(response.user);
            }

            return true;
        } catch (error) {
            this.clearAuthData();
            return false;
        }
    }

    private saveAuthData(response: AuthResponse): void {
        localStorage.setItem(this.tokenKey, response.access_token);
        localStorage.setItem(this.userKey, JSON.stringify(response.user));
        this.isAuthenticatedSubject.next(true);
        this.currentUserSubject.next(response.user);
    }

    private clearAuthData(): void {
        localStorage.removeItem(this.tokenKey);
        localStorage.removeItem(this.userKey);
        this.isAuthenticatedSubject.next(false);
        this.currentUserSubject.next(null);
    }

    getToken(): string | null {
        return localStorage.getItem(this.tokenKey);
    }

    getUser(): any {
        return this.currentUserSubject.value;
    }

    isAuthenticated(): boolean {
        return this.hasToken();
    }
}