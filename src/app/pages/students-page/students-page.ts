import { Component } from '@angular/core';
import { StudentCard } from '../../components/student-card/student-card';

@Component({
  selector: 'app-students-page',
  imports: [StudentCard],
  templateUrl: './students-page.html',
  styleUrl: './students-page.css'
})
export class StudentsPage {
  students = [
    { id: 1, name: 'Maya Hassan', faculty: 'Computer Science' },
    { id: 2, name: 'Adam Schneider', faculty: 'Engineering' },
    { id: 3, name: 'Farah Adel', faculty: 'Business' },
    { id: 4, name: 'Omar Khalil', faculty: 'Computer Science' },
    { id: 5, name: 'Lina Weber', faculty: 'Engineering' },
    { id: 6, name: 'Karim Youssef', faculty: 'Business' },
    { id: 7, name: 'Nour Ibrahim', faculty: 'Computer Science' },
    { id: 8, name: 'Youssef Samir', faculty: 'Engineering' }
  ];
}