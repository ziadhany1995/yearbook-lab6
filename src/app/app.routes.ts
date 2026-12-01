import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { StudentsPage } from './pages/students-page/students-page';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'students', component: StudentsPage }
];