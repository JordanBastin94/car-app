import { Component, inject } from '@angular/core';
import { Router, RouterLink } from "@angular/router";
import { AuthService } from '../../core/services/auth/auth-service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

  authService = inject(AuthService);
  router = inject(Router);

  isLoggedNav = this.authService.isLogged;
  isAdminNav = this.authService.isAdmin;

  logout(){

    console.log(this.isLoggedNav);
    console.log(this.isAdminNav);
    
    
    this.authService.logout();
    this.router.navigateByUrl('');
  }

}
