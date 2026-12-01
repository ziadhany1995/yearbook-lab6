import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { delay } from 'rxjs';

export interface Student {
  id: number;
  name: string;
  faculty: string;
}

@Injectable({ providedIn: 'root' })
export class StudentService {
  private http = inject(HttpClient);

  getStudents() {
    return this.http.get<Student[]>('mock-api/students.json')
      .pipe(delay(300));
  }
}
