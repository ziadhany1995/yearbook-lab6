import { Component, inject, input } from '@angular/core';
import { SavedService } from '../../services/saved';

@Component({
  selector: 'app-student-card',
  imports: [],
  templateUrl: './student-card.html',
  styleUrl: './student-card.css'
})
export class StudentCard {
  student = input.required<{
    id: number;
    name: string;
    faculty: string;
  }>();

  readonly saved = inject(SavedService);

  toggle(event: Event) {
    event.preventDefault();
    event.stopPropagation();
    this.saved.toggle(this.student().id);
  }
}