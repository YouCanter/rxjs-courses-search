import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Course } from './course.model';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private initialCourses: Course[] = [
    { id: 1, title: 'Angular Basics', category: 'Frontend', duration: '5 год' },
    { id: 2, title: 'RxJS in Depth', category: 'Frontend', duration: '4 год' },
    { id: 3, title: 'Advanced TypeScript', category: 'Frontend', duration: '6 год' },
    { id: 4, title: 'Node.js Essentials', category: 'Backend', duration: '8 год' },
    { id: 5, title: 'NestJS Masterclass', category: 'Backend', duration: '10 год' },
    { id: 6, title: 'Figma for Developers', category: 'Design', duration: '3 год' }
  ];

  private coursesSubject = new BehaviorSubject<Course[]>(this.initialCourses);

  getCourses(): Observable<Course[]> {
    return this.coursesSubject.asObservable();
  }

  addCourse(courseData: Omit<Course, 'id'>): void {
    const currentCourses = this.coursesSubject.getValue();
    const newId = currentCourses.length > 0 ? Math.max(...currentCourses.map(c => c.id)) + 1 : 1;
    const newCourse: Course = { id: newId, ...courseData };
    this.coursesSubject.next([...currentCourses, newCourse]);
  }

  deleteCourse(id: number): void {
    const currentCourses = this.coursesSubject.getValue();
    const updatedCourses = currentCourses.filter(course => course.id !== id);
    this.coursesSubject.next(updatedCourses);
  }
}