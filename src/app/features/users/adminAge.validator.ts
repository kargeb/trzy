import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const adminAgeValidator: ValidatorFn = (
  control: AbstractControl,
): ValidationErrors | null => {
  const permissions = control.get('permissions');
  const age = control.get('age');

  if (!permissions || !age) {
    return null;
  }

  if (permissions.value === 'ADMIN' && age.value < 18) {
    return { adminTooYoung: true };
  }

  return null;
};
