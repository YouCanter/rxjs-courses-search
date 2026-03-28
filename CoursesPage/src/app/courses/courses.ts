import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { Observable } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap, startWith } from 'rxjs/operators';
import { CourseService } from './course'; // Імпортуємо з сусіднього файлу course.ts
import { Course } from './course.model';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './courses.html',
  styleUrl: './courses.css' // Або styleUrls: ['./courses.css'], якщо styleUrl підкреслює червоним
})
export class CoursesComponent implements OnInit {
  searchControl = new FormControl('');
  courses$!: Observable<Course[]>;

  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    this.courses$ = this.searchControl.valueChanges.pipe(
      startWith(''),
      debounceTime(300),
      distinctUntilChanged(),
      switchMap((searchTerm) => this.courseService.getCourses(searchTerm || ''))
    );
  }
}