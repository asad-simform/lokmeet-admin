import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { MenuModule } from 'primeng/menu';
import { MenuItem } from 'primeng/api';
import { SelectChangeEvent, SelectModule } from 'primeng/select';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../auth-service';
import { ToastService } from '../toast-service';
import { HttpErrorResponse } from '@angular/common/http';

export type OwnerStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'SUSPENDED';

export interface BusinessOwner {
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

@Component({
    selector: 'app-event-component',
    imports: [
        CommonModule,
        TableModule,
        InputTextModule,
        ButtonModule,
        MenuModule,
        SelectModule,
        FormsModule,
        RouterLink,
    ],
    templateUrl: './event-component.html',
    styleUrl: './event-component.css',
})
export class EventComponent {
    owners = signal<BusinessOwner[]>([]);
    private authService = inject(AuthService);
    private toastService = inject(ToastService);

    // Track selected status filter
    statusOptions = [
        { label: 'Pending', value: 'PENDING' },
        { label: 'Approved', value: 'APPROVED' },
        { label: 'Rejected', value: 'REJECTED' },
        { label: 'Suspended', value: 'SUSPENDED' },
    ];
    selectedStatus = signal<OwnerStatus>('PENDING');
    ngOnInit(): void {
        this.status(this.selectedStatus());
    }

    status(status: OwnerStatus) {
        this.authService.ownerList(this.selectedStatus()).subscribe({
            next: (res) => {
                if (res.ok) {
                    this.toastService.showSuccess(res.body?.message || 'Owners fetched');
                    this.owners.set(res.body?.data || []);
                }
            },
            error: (err: HttpErrorResponse) => {
                this.toastService.showError(err.error.message);
            },
        });
    }
}
