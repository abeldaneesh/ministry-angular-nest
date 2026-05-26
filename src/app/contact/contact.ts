import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  contacts = [
    { name: 'V. D. Satheesan', email: 'cm@kerala.gov.in' },
    { name: 'Ramesh Chennithala', email: 'home.minister@kerala.gov.in' },
    { name: 'P. K. Kunhalikutty', email: 'industries@kerala.gov.in' },
    { name: 'K. Muraleedharan', email: 'health@kerala.gov.in' },
    { name: 'Bindhu Krishna', email: 'wcd@kerala.gov.in' }
  ];
}
