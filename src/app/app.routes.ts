import { Routes } from '@angular/router';
import { Home as HomeComponent } from './pages/home/home';
import { Details as DetailsComponent } from './pages/details/details';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'car/:id', component: DetailsComponent },
  { path: '**', redirectTo: '' }
];