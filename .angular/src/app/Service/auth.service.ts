import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LogIn } from '../Models/LogIn.model';
import { Observable } from 'rxjs';
import { environment } from "../environments/environment";
import { SignUpModel } from '../Models/SignUp.model';
import { Client } from '../Models/Client.model';
import { Router, RouterLink } from '@angular/router';



@Injectable({
  providedIn: 'root'
})
export class AuthServiceService {
  //currURL=`${environment.baseURL}/Auth`
  isLibrarian:Boolean=false;
  signInClient:Client=new Client;
  
  constructor(private _httpClient: HttpClient,
    private router: Router
    ) { }
  
  

  signIn(loginModel:LogIn):Observable<any>{
    return this._httpClient.post<any>(
      `https://localhost:7148/api/Auth/signIn`,loginModel
    );

  }

  signUp(signUp:SignUpModel):Observable<any>{
    return this._httpClient.post<any>(
      `https://localhost:7148/api/Auth/signUp`,signUp
    );
  }

  logOut(){
    localStorage.removeItem('currentUser');
    this.router.navigate(['/']);
  }
  
}
