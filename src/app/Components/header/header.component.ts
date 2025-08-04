import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthServiceService } from '../../Service/auth.service';
import { Client } from '../../Models/Client.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit{
  currentUser: Client|null=null;

  constructor(private authService: AuthServiceService,private router:Router){}

  ngOnInit(): void {
    this.authService.isAuthenticated$.subscribe(isAuth => {
      if (isAuth) {
        this.currentUser = this.authService.getCurrentClient();
      } else {
        this.currentUser = null;
      }
    });
    if (this.authService.isAuthenticated) {
      this.currentUser = this.authService.getCurrentClient();
    }
    console.log(this.currentUser);
    
  }
  
  
  logout(): void {
    this.authService.logOut();
    this.currentUser = null; 
  }
}


