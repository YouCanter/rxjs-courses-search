import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Observable, combineLatest } from 'rxjs';
import { debounceTime, distinctUntilChanged, map, startWith } from 'rxjs/operators';
import { CourseService } from './course';
import { Course } from './course.model';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './courses.html',
  styleUrl: './courses.css'
})
export class CoursesComponent implements OnInit {
  isModalOpen = false;

  searchControl = new FormControl('');
  categoryControl = new FormControl('All'); 
  
  courseForm = new FormGroup({
    title: new FormControl('', Validators.required),
    category: new FormControl('', Validators.required),
    hours: new FormControl<number | null>(null, Validators.min(0)),
    minutes: new FormControl<number | null>(null, Validators.min(0))
  });

  courses$!: Observable<Course[]>;
  uniqueCategories$!: Observable<string[]>; 

  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    const search$ = this.searchControl.valueChanges.pipe(
      startWith(''),
      debounceTime(300),
      distinctUntilChanged()
    );
    const category$ = this.categoryControl.valueChanges.pipe(
      startWith('All')
    );
    const allCourses$ = this.courseService.getCourses();
    this.uniqueCategories$ = allCourses$.pipe(
      map(courses => {
        const categories = courses.map(c => c.category);
        return [...new Set(categories)]; 
      })
    );
    this.courses$ = combineLatest([allCourses$, search$, category$]).pipe(
      map(([courses, searchTerm, selectedCategory]) => {
        return courses.filter(course => {
          const matchesSearch = searchTerm ? 
            course.title.toLowerCase().includes(searchTerm.toLowerCase()) : true;
          const matchesCategory = selectedCategory && selectedCategory !== 'All' ? 
            course.category === selectedCategory : true;
          return matchesSearch && matchesCategory;
        });
      })
    );
  }

  openModal(): void { this.isModalOpen = true; }
  
  closeModal(): void { 
    this.isModalOpen = false; 
    this.courseForm.reset(); 
  }
  
  isFormValid(): boolean {
    const h = this.courseForm.value.hours || 0;
    const m = this.courseForm.value.minutes || 0;
    return this.courseForm.valid && (h > 0 || m > 0);
  }

  onSubmit(): void {
    if (this.isFormValid()) {
      let h = this.courseForm.value.hours || 0;
      let m = this.courseForm.value.minutes || 0;
      if (m >= 60) {
        h += Math.floor(m / 60);
        m = m % 60;
      }
      let finalDuration = '';
      if (h > 0 && m > 0) finalDuration = `${h} год ${m} хв`;
      else if (h > 0) finalDuration = `${h} год`;
      else if (m > 0) finalDuration = `${m} хв`;

      this.courseService.addCourse({
        title: this.courseForm.value.title!,
        category: this.courseForm.value.category!,
        duration: finalDuration
      });
      this.closeModal();
    }
  }

  onDelete(id: number): void {
    this.courseService.deleteCourse(id);
  }
}