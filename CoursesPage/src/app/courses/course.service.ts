import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Course } from './course.model';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private courses: Course[] = [
    { id: 1, title: 'Angular Basics', category: 'Web Development', duration: '5 годин' },
    { id: 2, title: 'RxJS in Depth', category: 'Web Development', duration: '4 години' },
    { id: 3, title: 'Advanced TypeScript', category: 'Programming', duration: '6 годин' },
    { id: 4, title: 'Node.js for Beginners', category: 'Backend', duration: '7 годин' },
    { id: 5, title: 'UI/UX Fundamentals', category: 'Design', duration: '3 години' }
  ];

  getCourses(searchTerm: string = ''): Observable<Course[]> {
    const filteredCourses = this.courses.filter(course => 
      course.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    return of(filteredCourses).pipe(delay(500));
  }
}