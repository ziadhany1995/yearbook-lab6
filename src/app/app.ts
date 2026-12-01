import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { StudentsPage } from './pages/students-page/students-page';

@Component({
  selector: 'app-root',
  imports: [Header, StudentsPage],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}