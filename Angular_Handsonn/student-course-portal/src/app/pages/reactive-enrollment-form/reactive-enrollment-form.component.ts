import { Component, OnInit } from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
@Component({
  selector: 'app-reactive-enrollment-form',
  imports: [ReactiveFormsModule],
  templateUrl: './reactive-enrollment-form.component.html',
  styleUrl: './reactive-enrollment-form.component.css',
})
export class ReactiveEnrollmentFormComponent implements OnInit {
  enrollForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.enrollForm = this.fb.group({
      studentName: ['', [Validators.required, Validators.minLength(3)]],

      studentEmail: this.fb.control(
        '',
        [Validators.required, Validators.email],
        [this.simulateEmailCheck.bind(this)],
      ),
      courseId: [null, [Validators.required, this.noCourseCode]],
      preferredSemester: ['Odd', Validators.required],

      agreeToTerms: [false, Validators.requiredTrue],
      additionalCourses: this.fb.array([])
    });
  }
  addCourse(): void {
    this.additionalCourses.push(new FormControl('', Validators.required));
  }
  removeCourse(index: number): void {
    this.additionalCourses.removeAt(index);
  }

  get additionalCourses() {
    // Getter avoids casting FormArray inside the template.

    return this.enrollForm.get('additionalCourses') as FormArray;
  }

  onSubmit(): void {
    console.log(this.enrollForm.value);

    console.log(this.enrollForm.getRawValue());
  }

  noCourseCode(control: AbstractControl): ValidationErrors | null {
    if (control.value && control.value.startsWith('XX')) {
      return { noCourseCode: true };
    }

    return null;
  }

  simulateEmailCheck(
    control: AbstractControl,
  ): Promise<ValidationErrors | null> {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (control.value && control.value.includes('test@')) {
          resolve({ emailTaken: true });
        } else {
          resolve(null);
        }
      }, 800);
    });
  }

  // enrollForm.value excludes disabled controls.
  // enrollForm.getRawValue() includes all controls.
}
