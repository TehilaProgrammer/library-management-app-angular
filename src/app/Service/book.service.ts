import { HttpClient, HttpHeaders } from '@angular/common/http';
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

  getBooksByClient(email: string): Observable<Book[]> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });
  
    return this._httpClient.post<Book[]>(
      `${this.currURL}/byClient`,
      JSON.stringify({ email: email }),
      { headers: headers }
    );
  }
  

  updateBook(id:number,book:Book):Observable<Book>{
     return this._httpClient.put<Book>(
      `${this.currURL}/${id}`,book
     )
  }

  updateBooksByOrder(books:Book[]):Observable<any>{
    console.log(books);
    return this._httpClient.put<any>(
      `${this.currURL}/updateBooks`,books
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
