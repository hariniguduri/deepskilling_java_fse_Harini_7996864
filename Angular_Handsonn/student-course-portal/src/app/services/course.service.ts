import { Injectable } from '@angular/core';
import { delay, Observable, of } from 'rxjs';
import { Course } from '../models/course.model';

const MOCK_COURSES: Course[] = [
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

@Injectable({ providedIn: 'root' })
export class CourseService {
  getCourses(): Observable<Course[]> {
    return of(MOCK_COURSES).pipe(delay(800));
  }

  /** Synchronous lookup used by CourseDetailComponent via route param. */
  getCourseById(id: number): Course | undefined {
    return MOCK_COURSES.find((c) => c.id === id);
  }
}
