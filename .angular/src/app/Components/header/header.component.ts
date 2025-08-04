import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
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

  
ngOnInit(): void {
  if (typeof window !== 'undefined' && window.localStorage) {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      this.currentUser = JSON.parse(storedUser);
    }
    console.log(this.currentUser);
    
  }
}

constructor(private authService: AuthServiceService,){}
  
  logout(): void {
    this.authService.logOut();
  }
}
