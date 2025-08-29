import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  constructor(private router: Router) {}

  login() {
    // Ignoramos validaciones, siempre deja pasar
    this.router.navigate(['/home']); // cambia '/home' por la ruta que muestre tus ventanas
  }
}
