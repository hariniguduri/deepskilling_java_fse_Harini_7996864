import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { CourseCardComponent } from '../../components/course-card/course-card.component';
import { Course } from '../../models/course.model';
import { loadCourses } from '../../store/course/course.actions';
import {
    selectAllCourses,
    selectCoursesError,
    selectCoursesLoading,
} from '../../store/course/course.selectors';

@Component({
  selector: 'app-course-list',
  imports: [CommonModule, CourseCardComponent, FormsModule],
  templateUrl: './course-list.component.html',
  styleUrl: './course-list.component.css',
})
export class CourseListComponent implements OnInit {
  courses$: Observable<Course[]>;
  loading$: Observable<boolean>;
  error$: Observable<string | null>;

  // Search term bound to the search input via [(ngModel)]
  searchTerm = '';

  constructor(
    private readonly store: Store,
    private readonly router: Router,
    private readonly route: ActivatedRoute,
  ) {
    this.courses$ = this.store.select(selectAllCourses);
    this.loading$ = this.store.select(selectCoursesLoading);
    this.error$ = this.store.select(selectCoursesError);
  }

  ngOnInit(): void {
    this.store.dispatch(loadCourses());

    // Read back the search query param if the user navigated here with one.
    const search = this.route.snapshot.queryParamMap.get('search');
    if (search) {
      this.searchTerm = search;
    }
  }

  // trackBy improves *ngFor performance: Angular reuses DOM nodes for unchanged
  // items instead of destroying and recreating the entire list on every change.
  trackByCourseId(index: number, course: Course): number {
    return course.id;
  }

  /** Navigate to the detail page for a specific course. */
  goToDetail(courseId: number): void {
    this.router.navigate(['courses', courseId]);
  }

  /** Update the URL query param as the user types in the search box. */
  onSearchChange(): void {
    this.router.navigate(['courses'], {
      queryParams: { search: this.searchTerm || null },
      queryParamsHandling: 'merge',
    });
  }
}
