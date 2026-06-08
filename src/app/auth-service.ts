import { inject, Injectable, signal } from '@angular/core';
import { BASE_URL } from './app.config';
import { HttpClient } from '@angular/common/http';

type OwnerStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'SUSPENDED';

interface BusinessOwner {
    userId: string;
    businessName: string;
    status: OwnerStatus;
    user: {
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
        avatarUrl: string | null;
    };
}

@Injectable({
    providedIn: 'root',
})
export class AuthService {
    loginStatus = signal(false);
    userEmail = signal<string | undefined>(undefined);
    private baseUrl = inject(BASE_URL);
    private http = inject(HttpClient);

    login(data: { email: string; password: string }) {
        return this.http.post<{
            message: string;
            data: {
                id: string;
                email: string;
                firstName: string;
                lastName: string;
                phone: string;
                isVerified: boolean;
            };
        }>(this.baseUrl + '/api/auth/admin', data, {
            observe: 'response',
            withCredentials: true,
        });
    }

    ownerList(status: OwnerStatus) {
        return this.http.get<{ message: string; data: BusinessOwner[] }>(
            this.baseUrl + `/api/admin/list-owners?status=${status}`,
            {
                observe: 'response',
                withCredentials: true,
            },
        );
    }
}
