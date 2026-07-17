import { TestBed } from '@angular/core/testing';
import { CourseService } from './course.service';
import { Course } from '../models/course.model';

describe('CourseService', () => {
  let service: CourseService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [CourseService],
    });
    service = TestBed.inject(CourseService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  // Test getCourses() returns an Observable that emits the 5 mock courses
  it('should return 5 mock courses from getCourses()', (done) => {
    service.getCourses().subscribe({
      next: (courses: Course[]) => {
        expect(courses.length).toBe(5);
        done();
      },
    });
    // Note: the mock uses delay(800) — jasmine will wait for done() callback.
  });

  // Test getCourseById returns the correct course
  it('should return a course by id via getCourseById()', () => {
    const course = service.getCourseById(1);
    expect(course).toBeDefined();
    expect(course?.name).toBe('Angular Basics');
  });

  // Test getCourseById returns undefined for unknown id
  it('should return undefined for unknown id in getCourseById()', () => {
    const course = service.getCourseById(999);
    expect(course).toBeUndefined();
  });
});
