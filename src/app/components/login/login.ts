import { Component, inject } from '@angular/core'; // 1. Ajout de inject
import { Router } from '@angular/router'; // 2. Import du Router
import { ReactiveFormsModule, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Auth, UserData } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true, // Assure-toi d'être en standalone si tu utilises "imports"
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  monForm: FormGroup;

  // Utilisation de inject() pour rester moderne (comme dans tes routes)
  private router = inject(Router);
  private auth = inject(Auth);
  private fb = inject(FormBuilder);

  constructor() {
    this.monForm = this.fb.group({
      username: new FormControl('', [Validators.required, Validators.minLength(2)]),
      password: new FormControl('', [Validators.required]),
    });
  }

  onSubmit() {
    if (this.monForm.invalid) return;

    const userDataForm: UserData = {
      username: this.monForm.get('username')?.value,
      password: this.monForm.get('password')?.value,
    };

    const ok = this.auth.login(userDataForm);

    if (!ok) {
      console.log('Login invalide');
      return;
    }

    console.log('Login OK, redirection...');

    // 3. LA REDIRECTION : On envoie l'utilisateur vers le profil
    this.router.navigate(['/profil']);
  }
}
