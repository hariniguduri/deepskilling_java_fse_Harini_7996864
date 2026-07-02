import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {
  Course,
  CourseCardComponent,
} from '../../components/course-card/course-card.component';

@Component({
  selector: 'app-course-list',
  imports: [CommonModule, CourseCardComponent],
  templateUrl: './course-list.component.html',
  styleUrl: './course-list.component.css',
})
export class CourseListComponent implements OnInit {
  selectedCourseId?: number;
  isLoading = true;
  courses: Course[] = [
    {
      id: 1,
      name: 'Angular Basics',
      code: 'ANG101',
      credits: 3,
      gradeStatus: 'passed',
    },

    {
      id: 2,
      name: 'TypeScript Fundamentals',
      code: 'TS102',
      credits: 4,
      gradeStatus: 'failed',
    },

    {
      id: 3,
      name: 'Web Development',
      code: 'WEB103',
      credits: 3,
      gradeStatus: 'pending',
    },

    {
      id: 4,
      name: 'Database Systems',
      code: 'DB104',
      credits: 4,
      gradeStatus: 'passed',
    },

    {
      id: 5,
      name: 'Software Engineering',
      code: 'SE105',
      credits: 3,
      gradeStatus: 'pending',
    },
  ];

  ngOnInit(): void {
    setTimeout(() => {
      this.isLoading = false;
    }, 1500);
  }
  trackByCourseId(index: number, course: Course): number {
    // trackBy improves performance because Angular
    // reuses existing DOM elements instead of recreating them.

    return course.id;
  }

  onEnroll(courseId: number): void {
    console.log('Enrolling in course: ' + courseId);
    this.selectedCourseId = courseId;
  }
}
