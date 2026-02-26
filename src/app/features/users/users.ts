import { Component, inject } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { noCValidator } from './noCLetter.validator';
import { adminAgeValidator } from './adminAge.validator';

export enum Permissions {
  ADMIN = 'ADMIN',
  READ = 'READ',
  WRITE = 'WRITE',
}

@Component({
  selector: 'app-users',
  standalone: false,
  templateUrl: './users.html',
  styleUrl: './users.scss',
})
export class Users {
  private readonly fb = inject(FormBuilder);

  public permissions = Permissions;

  public form = this.fb.group(
    {
      name: ['', [Validators.required, noCValidator()]],
      age: [0, [Validators.required, Validators.min(10)]],
      permissions: [this.permissions.ADMIN, Validators.required],
      isActive: [true],
      assets: this.fb.array([
        this.fb.group({
          type: [],
          quantity: [],
        }),
      ]),
    },
    {
      validators: [adminAgeValidator],
    },
  );

  public onSubmit() {
    console.log('form', this.form.value);
  }

  public get assets(): FormArray {
    return this.form.controls.assets;
  }

  public addAsset() {
    const arrayGroup: FormGroup = this.fb.group({
      type: [],
      quantity: [],
    });

    this.assets.push(arrayGroup);
  }

  public deleteAsset(index: number) {
    this.assets.removeAt(index);
  }

  public showForm() {
    console.log('form:', this.form);
  }
}
