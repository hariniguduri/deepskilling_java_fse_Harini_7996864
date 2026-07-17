import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideStore } from '@ngrx/store';
import { AppComponent } from './app.component';
import { routes } from './app.routes';
import { courseFeatureKey, courseReducer } from './store/course/course.reducer';
import { enrollmentFeatureKey, enrollmentReducer } from './store/enrollment/enrollment.reducer';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [
        provideRouter(routes),
        provideStore({
          [courseFeatureKey]: courseReducer,
          [enrollmentFeatureKey]: enrollmentReducer,
        }),
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have the 'student-course-portal' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('student-course-portal');
  });

  it('should render the header component', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    // The app shell contains app-header — verify it exists in the DOM.
    expect(compiled.querySelector('app-header')).toBeTruthy();
  });
});
