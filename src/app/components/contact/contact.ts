import { Component } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { ContactService } from '../../services/contact';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {
  contactForm: FormGroup;
  submitted = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private contactService: ContactService
  ) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', Validators.required],
      message: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.contactForm.valid) {
      this.submitted = false;
      this.errorMessage = '';

      this.contactService.sendMessage(this.contactForm.value)
        .subscribe({
          next: (response) => {
            this.submitted = true;
            this.contactForm.reset();
            console.log(response.message);
          },
          error: (error: HttpErrorResponse) => {
            this.errorMessage =
              'Unable to send your message. Please try again.';
            console.error(error);
          }
        });
    }
  }
}