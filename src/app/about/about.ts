import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {
  ministers = [
    {
      name: 'Shri V. D. Satheesan',
      role: 'Chief Minister',
      portfolio: 'Finance, Law, Planning'
    },
    {
      name: 'Shri Ramesh Chennithala',
      role: 'Minister for Home & Vigilance',
      portfolio: 'Home Affairs, Vigilance'
    },
    {
      name: 'Shri P. K. Kunhalikutty',
      role: 'Minister for Industries & IT',
      portfolio: 'Industries, Information Technology'
    },
    {
      name: 'Shri K. Muraleedharan',
      role: 'Minister for Health & Family Welfare',
      portfolio: 'Health, Family Welfare'
    },
    {
      name: 'Smt. Bindhu Krishna',
      role: 'Minister for Labour & Women\'s Development',
      portfolio: 'Labour, Women & Child Development'
    }
  ];
}
