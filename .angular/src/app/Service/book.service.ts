import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Book } from '../Models/Book.model';
import { environment } from "../environments/environment";

@Injectable({
  providedIn: 'root'
})
export class BookService {
  currURL=`${environment.baseURL}/Book`
  constructor(private _httpClient: HttpClient) { }
   
  getBooks():Observable<Book[]>{
     return this._httpClient.get<Book[]>(
        `${this.currURL}`
     );
  }

  getBookById(id:number):Observable<Book>{
    return this._httpClient.get<Book>(
       `${this.currURL}/${id}`
    );
  }

  updateBook(id:number,book:Book):Observable<Book>{
     return this._httpClient.put<Book>(
      `${this.currURL}/${id}`,book
     )
  }

  addBook(book:Book):Observable<Book>{
    return this._httpClient.post<Book>(
      `${this.currURL}`,book
    )
  }

  deleteBook(id:number):Observable<any>{
    return this._httpClient.delete<any>(
      `${this.currURL}/${id}`
    )
  }







}
