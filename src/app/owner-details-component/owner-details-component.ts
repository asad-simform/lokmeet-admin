import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';

export type OwnerStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'SUSPENDED';
export type DocStatus = 'PENDING' | 'APPROVED' | 'REJECTED';
export type DocEnum = 'PAN_CARD' | 'GST_CERTIFICATE' | 'BUSINESS_PROOF';

export interface OwnerDetailsPayload {
    userId: string;
    businessName: string;
    status: OwnerStatus;
    panNumber: string;
    gstNumber: string;
    ownerDocs: {
        id: number;
        status: DocStatus;
        docType: DocEnum;
        docUrl: string;
    }[];
}

@Component({
    selector: 'app-owner-details-component',
    imports: [CommonModule, ButtonModule],
    templateUrl: './owner-details-component.html',
    styleUrl: './owner-details-component.css',
})
export class OwnerDetailsComponent implements OnInit {
    private activatedRoute = inject(ActivatedRoute);
    id!: string | null;
    ownerData!: OwnerDetailsPayload;
    // Mocking an incoming server API response block matching your exact schema structure

    ngOnInit(): void {
        this.activatedRoute.paramMap.subscribe((params) => {
            this.id = params.get('id');
            console.log(this.id);
        });
        this.ownerData = {
            userId: 'USR-8942',
            businessName: 'Quantum Horizon Trading Ltd.',
            status: 'PENDING',
            panNumber: 'ABCDE1234F',
            gstNumber: '27ABCDE1234F1Z5',
            ownerDocs: [
                {
                    id: 101,
                    status: 'APPROVED',
                    docType: 'PAN_CARD',
                    docUrl: 'https://example.com/files/pan_card.pdf',
                },
                {
                    id: 102,
                    status: 'PENDING',
                    docType: 'GST_CERTIFICATE',
                    docUrl: 'https://example.com/files/gst_cert.pdf',
                },
            ],
        };
    }
}
