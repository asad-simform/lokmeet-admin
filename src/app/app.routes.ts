import { Routes } from '@angular/router';
import { LoginComponent } from './login-component/login-component';
import { WrapperComponent } from './wrapper-component/wrapper-component';
import { EventComponent } from './event-component/event-component';
import { OwnerDetailsComponent } from './owner-details-component/owner-details-component';

export const routes: Routes = [
    {
        path: 'login',
        component: LoginComponent,
    },
    {
        path: '',
        component: WrapperComponent,
        children: [
            {
                path: '',
                redirectTo: 'event',
                pathMatch: 'full',
            },
            {
                path: 'event',
                component: EventComponent,
            },
            {
                path: 'event/:id',
                component: OwnerDetailsComponent,
            },
        ],
    },
];
