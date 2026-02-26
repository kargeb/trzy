import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function noCValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = control.value;

    if (!value) {
      return null;
    }

    const hasC = value.includes('c');

    console.log('value:', value);
    console.log('hasC:', hasC);

    return hasC ? { hasC: true } : null;
  };
}
