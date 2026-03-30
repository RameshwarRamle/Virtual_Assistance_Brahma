import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss'],
  template: `
    <form [formGroup]="form">
      <input formControlName="email" placeholder="Email" />
      <input formControlName="password" placeholder="Password" />
    </form>
  `,
})
export class FormComponent implements OnInit {
  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      email: [''],
      password: [''],
    });
  }

  ngOnInit() {
    this.formconfig();
  }

  formconfig() {
    window.addEventListener('voiceForm', (event: any) => {
      const { field, value } = event.detail;
      this.form.patchValue({ [field]: value });
    });

    window.addEventListener('voiceSubmit', () => {
      this.submitForm();
    });

    window.addEventListener('voiceClear', () => {
      this.form.reset();
    });
  }

  submitForm() {
    if (this.form.invalid) {
      alert('Form Invalid');
    } else {
      alert('Form Submitted');
    }
  }
}
