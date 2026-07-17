import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideMockStore, MockStore } from '@ngrx/store/testing';
import { SimpleChange } from '@angular/core';
import { CourseCardComponent } from './course-card.component';
import { Course } from '../../models/course.model';

const mockCourse: Course = {
  id: 1,
  name: 'Data Structures',
  code: 'CS101',
  credits: 4,
  gradeStatus: 'passed',
};

describe('CourseCardComponent', () => {
  let component: CourseCardComponent;
  let fixture: ComponentFixture<CourseCardComponent>;
  let store: MockStore;

  const initialState = {
    enrollment: { enrolledCourseIds: [] },
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CourseCardComponent],
      providers: [provideMockStore({ initialState })],
    }).compileComponents();

    store = TestBed.inject(MockStore);
    fixture = TestBed.createComponent(CourseCardComponent);
    component = fixture.componentInstance;
    // Set a valid @Input before detectChanges to avoid rendering with default empty course
    component.course = mockCourse;
    fixture.detectChanges();
  });

  // Test 1: Component is created
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // Test 2: @Input rendering — course name appears in the h3 element
  it('should display course name from @Input', () => {
    const h3 = fixture.debugElement.query(By.css('h3')).nativeElement as HTMLElement;
    expect(h3.textContent).toContain('Data Structures');
  });

  // Test 3: @Input rendering — course code appears in the template
  it('should display course code from @Input', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('CS101');
  });

  // Test 4: Enroll/Unenroll button exists and dispatches action on click
  it('should dispatch enrollInCourse action when Enroll button is clicked', () => {
    spyOn(store, 'dispatch');
    const button = fixture.debugElement.query(By.css('button')).nativeElement as HTMLButtonElement;
    button.click();
    fixture.detectChanges();
    expect(store.dispatch).toHaveBeenCalled();
  });

  // Test 5: ngOnChanges logs previous and current course values
  it('should log previous and current course value in ngOnChanges', () => {
    spyOn(console, 'log');
    const previousCourse: Course = { id: 0, name: 'Old', code: 'OLD', credits: 2, gradeStatus: 'pending' };
    const newCourse: Course = { id: 2, name: 'New Course', code: 'NEW', credits: 3, gradeStatus: 'passed' };

    component.ngOnChanges({
      course: new SimpleChange(previousCourse, newCourse, false),
    });

    expect(console.log).toHaveBeenCalledWith(
      'Course changed',
      jasmine.objectContaining({ previous: previousCourse, current: newCourse }),
    );
  });

  // Test 6: Show Details button toggles the expanded section
  it('should toggle expanded section when Show Details is clicked', () => {
    expect(component.isExpanded).toBeFalse();
    const buttons = fixture.debugElement.queryAll(By.css('button'));
    const detailsBtn = buttons[1].nativeElement as HTMLButtonElement;
    detailsBtn.click();
    fixture.detectChanges();
    expect(component.isExpanded).toBeTrue();
    const expanded = fixture.debugElement.query(By.css('div[*ngIf]'));
    expect(fixture.nativeElement.textContent).toContain('Course ID');
  });
});
