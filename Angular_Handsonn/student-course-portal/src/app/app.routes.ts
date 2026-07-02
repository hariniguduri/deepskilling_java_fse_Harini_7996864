import { Routes } from '@angular/router';
import { CourseListComponent } from './pages/course-list/course-list.component';
import { EnrollmentFormComponent } from './pages/enrollment-form/enrollment-form.component';
import { HomeComponent } from './pages/home/home.component';
import { ReactiveEnrollmentFormComponent } from './pages/reactive-enrollment-form/reactive-enrollment-form.component';
import { StudentProfileComponent } from './pages/student-profile/student-profile.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },

  { path: 'courses', component: CourseListComponent },

  { path: 'profile', component: StudentProfileComponent },

  { path: 'enroll', component: EnrollmentFormComponent },

  { path: 'enroll-reactive', component: ReactiveEnrollmentFormComponent },
];
