import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OwnerDetailsComponent } from './owner-details-component';

describe('OwnerDetailsComponent', () => {
    let component: OwnerDetailsComponent;
    let fixture: ComponentFixture<OwnerDetailsComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [OwnerDetailsComponent],
        }).compileComponents();

        fixture = TestBed.createComponent(OwnerDetailsComponent);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
