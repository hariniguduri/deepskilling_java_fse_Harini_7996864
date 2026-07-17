import { CanDeactivateFn } from '@angular/router';
import { ReactiveEnrollmentFormComponent } from '../pages/reactive-enrollment-form/reactive-enrollment-form.component';

/**
 * CanDeactivate guard for the reactive enrollment form.
 * If the form is dirty (user has unsaved changes), show a confirmation dialog.
 * Returns true (allow navigation) if confirmed, false to stay on the page.
 */
export const unsavedChangesGuard: CanDeactivateFn<ReactiveEnrollmentFormComponent> = (
  component: ReactiveEnrollmentFormComponent,
) => {
  if (component.enrollForm?.dirty) {
    return window.confirm('You have unsaved changes. Leave?');
  }
  return true;
};
