import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Category } from '../Models/Category.model';
import { Observable } from 'rxjs';
import { environment } from "../environments/environment";


@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  currURL=`${environment.baseURL}/Category`

  constructor(private _httpClient: HttpClient) { }

  getCategories():Observable<Category[]>{
    return this._httpClient.get<Category[]>(
      `${this.currURL}`
      
    );
  }
  getCategoryById(id:number):Observable<Category>{
    return this._httpClient.get<Category>(
     `${this.currURL}/${id}`
    );
  }
  updateCategory(id:number,Category:Category):Observable<Category>{
    return this._httpClient.put<Category>(
      `${this.currURL}/${id}`,Category
    );
  }
addCategory(Category:Category):Observable<Category>{
  return this._httpClient.post<Category>(
    `${this.currURL}`,Category
  )
}
deleteCategory(id:number):Observable<any>{
  return this._httpClient.delete<any>(
    `${this.currURL}/${id}`
  )
}


}
