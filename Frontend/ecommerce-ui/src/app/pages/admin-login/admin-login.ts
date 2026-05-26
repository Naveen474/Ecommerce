import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './admin-login.html',
  styleUrls: ['./admin-login.css']
})
export class AdminLoginComponent {

  email = '';
  password = '';

  constructor(private router: Router) {}

  login() {

    if (
      this.email === 'admin@gmail.com' &&
      this.password === 'admin123'
    ) {

      // SET ADMIN STATUS IN LOCAL STORAGE
      localStorage.setItem('admin', 'true');

      this.router.navigateByUrl('/admin');

    } else {

      alert('Invalid Email or Password');

    }
  }
}