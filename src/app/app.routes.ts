import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Dashboard } from './pages/dashboard/dashboard';
import { Booking } from './pages/booking/booking';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'dashboard', component: Dashboard },
  { path: 'booking', component: Booking }
]