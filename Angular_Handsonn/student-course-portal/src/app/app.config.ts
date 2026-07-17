import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideEffects } from '@ngrx/effects';
import { provideStore } from '@ngrx/store';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { routes } from './app.routes';
import { CourseEffects } from './store/course/course.effects';
import { courseFeatureKey, courseReducer } from './store/course/course.reducer';
import {
    enrollmentFeatureKey,
    enrollmentReducer,
} from './store/enrollment/enrollment.reducer';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideStore({
      [courseFeatureKey]: courseReducer,
      [enrollmentFeatureKey]: enrollmentReducer,
    }),
    provideEffects([CourseEffects]),
    provideStoreDevtools({ maxAge: 25 }),
  ],
};
