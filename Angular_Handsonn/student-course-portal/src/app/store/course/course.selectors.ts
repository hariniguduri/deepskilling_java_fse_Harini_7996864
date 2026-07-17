import { createFeatureSelector, createSelector } from '@ngrx/store';
import { selectEnrolledIds } from '../enrollment/enrollment.selectors';
import { CourseState, courseFeatureKey } from './course.reducer';

export const selectCourseState =
  createFeatureSelector<CourseState>(courseFeatureKey);

export const selectAllCourses = createSelector(
  selectCourseState,
  (state) => state.courses,
);

export const selectCoursesLoading = createSelector(
  selectCourseState,
  (state) => state.loading,
);

export const selectCoursesError = createSelector(
  selectCourseState,
  (state) => state.error,
);

export const selectEnrolledCourses = createSelector(
  selectAllCourses,
  selectEnrolledIds,
  (courses, enrolledIds) =>
    courses.filter((course) => enrolledIds.includes(course.id)),
);
