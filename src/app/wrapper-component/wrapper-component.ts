import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from '../footer-component/footer-component';
import { HeaderComponent } from '../header-component/header-component';

@Component({
    selector: 'app-wrapper-component',
    imports: [HeaderComponent, FooterComponent, RouterOutlet],
    templateUrl: './wrapper-component.html',
    styleUrl: './wrapper-component.css',
})
export class WrapperComponent {}
