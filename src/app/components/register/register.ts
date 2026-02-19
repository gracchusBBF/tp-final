import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Auth, UserData } from '../../services/auth';
import {Router} from "@angular/router";

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  monForm: FormGroup = new FormGroup({
    username: new FormControl('', [Validators.required, Validators.minLength(2)]),
    password: new FormControl('', [Validators.required]),
  });

  constructor(private auth: Auth, private router: Router) {}

  onSubmit() {
    if (this.monForm.invalid) return;

    const userData: UserData = {
      username: this.monForm.get('username')?.value,
      password: this.monForm.get('password')?.value,
    };

    this.auth.register(userData);
    this.router.navigate(['/profil']);
  }
}
