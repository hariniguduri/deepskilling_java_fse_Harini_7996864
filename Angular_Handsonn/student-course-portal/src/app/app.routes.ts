import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { unsavedChangesGuard } from './guards/unsaved-changes.guard';
import { CourseDetailComponent } from './pages/course-detail/course-detail.component';
import { CourseListComponent } from './pages/course-list/course-list.component';
import { EnrollmentFormComponent } from './pages/enrollment-form/enrollment-form.component';
import { HomeComponent } from './pages/home/home.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { ReactiveEnrollmentFormComponent } from './pages/reactive-enrollment-form/reactive-enrollment-form.component';
import { StudentProfileComponent } from './pages/student-profile/student-profile.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },

  // Nested routes under /courses — CourseListComponent and CourseDetailComponent
  // share the same URL segment; no separate layout shell needed here.
  { path: 'courses', component: CourseListComponent },
  { path: 'courses/:id', component: CourseDetailComponent },

  // canActivate guard checks AuthService.isLoggedIn; redirects to '/' if false.
  { path: 'profile', canActivate: [authGuard], component: StudentProfileComponent },

  // canActivate guard protects enrollment route.
  // canDeactivate guard warns user about unsaved reactive form changes.
  {
    path: 'enroll',
    canActivate: [authGuard],
    component: EnrollmentFormComponent,
  },

  {
    path: 'enroll-reactive',
    canActivate: [authGuard],
    canDeactivate: [unsavedChangesGuard],
    component: ReactiveEnrollmentFormComponent,
  },

  // Wildcard route — must always be LAST because Angular matches routes in order.
  { path: '**', component: NotFoundComponent },
];
