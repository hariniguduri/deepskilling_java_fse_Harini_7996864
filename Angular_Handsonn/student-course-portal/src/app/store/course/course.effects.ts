import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, of, switchMap } from 'rxjs';
import { CourseService } from '../../services/course.service';
import {
    loadCourses,
    loadCoursesFailure,
    loadCoursesSuccess,
} from './course.actions';

@Injectable()
export class CourseEffects {
  // Use inject() so dependencies are available when the class field initializer runs.
  // Constructor injection sets fields AFTER field initializers execute, which causes
  // "Cannot read properties of undefined" when the effect tries to call this.actions$.pipe().
  private readonly actions$ = inject(Actions);
  private readonly courseService = inject(CourseService);

  loadCourses$ = createEffect(() =>
    this.actions$.pipe(
      ofType(loadCourses),
      switchMap(() =>
        this.courseService.getCourses().pipe(
          map((courses) => loadCoursesSuccess({ courses })),
          catchError((error) =>
            of(loadCoursesFailure({ error: error.message })),
          ),
        ),
      ),
    ),
  );
}
