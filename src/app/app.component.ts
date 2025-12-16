import { Component } from '@angular/core';

import { AppointmentListComponent } from './appointment-list/appointment-list';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  imports: [AppointmentListComponent],
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'appointment-app';
}
