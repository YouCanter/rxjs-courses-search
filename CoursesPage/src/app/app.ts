import { Component } from '@angular/core';
import { CoursesComponent } from './courses/courses';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CoursesComponent], // Прибрали RouterOutlet звідси
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App { // <--- Замінили AppComponent на App
  title = 'CoursesPage';
}