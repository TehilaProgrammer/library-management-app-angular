import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LogIn } from '../Models/LogIn.model';
import { Observable, BehaviorSubject } from 'rxjs';
import { SignUpModel } from '../Models/SignUp.model';
import { Router } from '@angular/router';



@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {
  isLibrarian: Boolean = false;
  isAuthenticated$ = new BehaviorSubject<boolean>(false);


  constructor(private _httpClient: HttpClient, private router: Router) {
    if (typeof window !== 'undefined') {
      const isLoggedIn = !!localStorage.getItem('appSession');
      this.isAuthenticated$.next(isLoggedIn);
    }
  }

  get isAuthenticated(): boolean {
    return this.isAuthenticated$.getValue();
  }

  getCurrentClient(): any {
    if (typeof window !== 'undefined' && window.localStorage){
      const session = localStorage.getItem('appSession');
      return session ? JSON.parse(session).currentUser : null;
    }
  }


  signIn(loginModel: LogIn): Observable<any> {
    return new Observable(observer => {
      this._httpClient.post<any>(
        `https://localhost:7148/api/Auth/signIn`, loginModel).subscribe({
          next: (res) => {
            if (res && res.token) {
              localStorage.setItem('appSession', JSON.stringify({ currentUser: res.currClient, token: res.token }));
              this.isAuthenticated$.next(true);
            }
            observer.next(res.status);
            observer.complete();
          },
          error: (err) => {
            console.error("Login failed", err);
            observer.error(err);
          }
        })
    })
  }

  signUp(s: SignUpModel): Observable<any> {
    return new Observable(observer => {
      this._httpClient.post<any>(`https://localhost:7148/api/Auth/signUp`, s).subscribe({
        next: (res) => {
          if (res && res.token) {
            localStorage.setItem('appSession', JSON.stringify({ currentUser: res.client, token: res.token }));
            this.isAuthenticated$.next(true);
          }
          observer.next(res.status);
          observer.complete();
        },
        error: (err) => {
          console.error("Sign up failed", err);
          observer.error(err);
        }
      });
    });
  }

  logOut() {
    localStorage.removeItem('appSession');
    this.isAuthenticated$.next(false);
    this.router.navigate(['/']);
  }

}


