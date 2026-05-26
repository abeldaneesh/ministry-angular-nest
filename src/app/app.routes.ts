import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Ministers } from './ministers/ministers';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about', component: About },
  { path: 'ministers', component: Ministers },
  { path: 'contact', component: Contact },
  { path: '**', redirectTo: '' }
];
