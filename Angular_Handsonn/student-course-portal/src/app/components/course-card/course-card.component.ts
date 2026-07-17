import { CommonModule } from '@angular/common';
import {
    Component,
    Input,
    OnChanges,
    OnDestroy,
    SimpleChanges,
} from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable, Subscription } from 'rxjs';
import { HighlightDirective } from '../../directives/highlight.directive';
import { Course } from '../../models/course.model';
import { CreditLabelPipe } from '../../pipes/credit-label.pipe';
import {
    enrollInCourse,
    unenrollFromCourse,
} from '../../store/enrollment/enrollment.actions';
import { selectEnrolledIds } from '../../store/enrollment/enrollment.selectors';

@Component({
  selector: 'app-course-card',
  imports: [CommonModule, HighlightDirective, CreditLabelPipe],
  templateUrl: './course-card.component.html',
  styleUrl: './course-card.component.css',
})
export class CourseCardComponent implements OnChanges, OnDestroy {
  @Input() course: Course = {
    id: 0,
    name: '',
    code: '',
    credits: 0,
    gradeStatus: 'pending',
  };

  enrolledIds$: Observable<number[]>;
  enrolledIds: number[] = [];
  isExpanded = false;
  isEnrolled = false;
  private readonly subscription = new Subscription();

  get cardClasses() {
    return {
      'card--enrolled': this.isEnrolled,
      'card--full': this.course.credits >= 4,
      expanded: this.isExpanded,
    };
  }

  constructor(private readonly store: Store) {
    this.enrolledIds$ = this.store.select(selectEnrolledIds);
    this.subscription.add(
      this.enrolledIds$.subscribe((enrolledIds) => {
        this.enrolledIds = enrolledIds;
        this.isEnrolled = enrolledIds.includes(this.course.id);
      }),
    );
  }

  toggleDetails(): void {
    this.isExpanded = !this.isExpanded;
  }

  enroll(): void {
    if (this.enrolledIds.includes(this.course.id)) {
      this.store.dispatch(unenrollFromCourse({ courseId: this.course.id }));
    } else {
      this.store.dispatch(enrollInCourse({ courseId: this.course.id }));
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['course']) {
      this.isEnrolled = this.enrolledIds.includes(this.course.id);
      console.log('Course changed', {
        previous: changes['course'].previousValue,
        current: changes['course'].currentValue,
      });
    }
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
