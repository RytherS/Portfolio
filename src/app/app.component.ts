import { Component, ChangeDetectionStrategy } from '@angular/core';
import { HeaderComponent } from './modules/site-navigation/components/header/header.component';
import { RouterOutlet } from '@angular/router';

@Component({
	selector: 'app-root',
	templateUrl: './app.component.html',
	styleUrls: ['./app.component.scss'],
	changeDetection: ChangeDetectionStrategy.Eager,
	imports: [HeaderComponent, RouterOutlet],
})
export class AppComponent {}
