import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Client } from '../../Models/Client.model';
import { AuthServiceService } from '../../Service/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
    currentUser: Client|null=null;


    
  testimonials = [
    {
      text: "הספרייה הדיגיטלית שינתה לחלוטין את הדרך שבה אני מנהל את אוסף הספרים שלי. הכל מאורגן בצורה מושלמת ונגיש בקלות.",
      author: "דניאל כהן"
    },
    {
      text: "ממשק משתמש מדהים ופשוט לשימוש. ההמלצות החכמות עזרו לי לגלות ספרים חדשים שאני באמת אוהב.",
      author: "מיכל לוי"
    },
    {
      text: "כלי מצוין לניהול ספרייה. החיפוש החכם והיכולת לעקוב אחר התקדמות הקריאה הם תכונות שאני משתמש בהן כל יום.",
      author: "יוסי אברהם"
    }
  ];

  constructor(private router: Router,private authService: AuthServiceService) {
    this.currentUser = this.authService.getCurrentClient();    
  }

  login() {
    this.router.navigate(['/login']);
  }
}
