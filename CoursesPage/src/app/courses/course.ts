import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Course } from './course.model';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private initialCourses: Course[] = [
    { id: 1, title: 'Angular Basics', category: 'Web Development', duration: '5 годин' },
    { id: 2, title: 'RxJS in Depth', category: 'Web Development', duration: '4 години' },
    { id: 3, title: 'Advanced TypeScript', category: 'Programming', duration: '6 годин' }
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