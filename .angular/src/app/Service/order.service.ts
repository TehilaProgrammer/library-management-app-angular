import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Order } from '../Models/Order.model';
import { environment } from "../environments/environment";


@Injectable({
  providedIn: 'root'
})
export class OrderService {

  currURL=`https://localhost:7148/api/Order`;

  constructor(private _httpClient: HttpClient) { }
  getOrder():Observable<Order[]>{
    return this._httpClient.get<Order[]>(
      `${this.currURL}`  
    );
  }
  getOrderById(id:number):Observable<Order>{
    return this._httpClient.get<Order>(
      `${this.currURL}/${id}`
    );
  }
  updateOrder(id:number,Client:Order):Observable<Order>{
    return this._httpClient.put<Order>(
      `${this.currURL}/${id}`,Order
    );
  }
addOrder(order:Order):Observable<Order>{
  return this._httpClient.post<Order>(
    `${this.currURL}`,Order
  )
}
deleteOrder(id:number):Observable<any>{
  return this._httpClient.delete<any>(
    `${this.currURL}/${id}`
  )
}
}
