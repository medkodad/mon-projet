import { Component } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';

interface CourseItem {
  id: number;
  title: string;
  dueDate: string;
  code: string;
}

@Component({
  selector: 'app-courses',
  imports: [DatePipe, UpperCasePipe],
  templateUrl: './courses.html',
  styleUrl: './courses.css'
})
export class Courses {
  pageTitle = 'TaskFlow';
  canDelete = false;
  rename() { this.pageTitle = 'Mes tâches'; }


  courses: CourseItem[] = [
    { id: 1, title: 'Lire le cours Angular', dueDate: '2026-11-15', code: 'ANG-01' },
    { id: 2, title: 'Installer le CLI', dueDate: '2026-11-20', code: 'ANG-02' },
    { id: 3, title: 'Créer TaskFlow', dueDate: '2026-11-25', code: 'ANG-03' },
  ];

  clearCourses() { this.courses = []; }
  resetCourses() {
    this.courses = [
      { id: 1, title: 'Lire le cours Angular', dueDate: '2026-11-15', code: 'ANG-01' },
      { id: 2, title: 'Installer le CLI', dueDate: '2026-11-20', code: 'ANG-02' },
      { id: 3, title: 'Créer TaskFlow', dueDate: '2026-11-25', code: 'ANG-03' },
    ];
  }
}
