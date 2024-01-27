import { Component, inject, signal } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

type Field = 'name' | 'email' | 'message';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  readonly maxLength = 280;
  readonly topics = ['General', 'Support', 'Press'];
  readonly sentTo = signal<string | null>(null);

  readonly form = inject(NonNullableFormBuilder).group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    topic: ['General'],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(this.maxLength)]],
  });

  error(field: Field): string | null {
    const control = this.form.controls[field];
    if (!control.touched || control.valid) return null;
    if (control.hasError('required')) return 'This field is required.';
    if (control.hasError('email')) return 'Enter a valid email address.';
    if (control.hasError('minlength')) return 'Write at least 10 characters.';
    return `Keep it under ${this.maxLength} characters.`;
  }

  submit() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.sentTo.set(this.form.getRawValue().name);
    this.form.reset();
  }
}
