import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Order } from '../Models/Order.model';
import { environment } from "../environments/environment";
import { Book } from '../Models/Book.model';


@Injectable({
  providedIn: 'root'
})
export class OrderService {

  currURL = `https://localhost:7148/api/Order`;

  constructor(private _httpClient: HttpClient) { }
  getOrder(): Observable<Order[]> {
    return this._httpClient.get<Order[]>(
      `${this.currURL}`
    );
  }
  getOrderById(id: number): Observable<Order> {
    return this._httpClient.get<Order>(
      `${this.currURL}/${id}`
    );
  }

  getByClientId(id: number): Observable<Order[]> {
    return this._httpClient.get<Order[]>(
      `${this.currURL}/byClientId/${id}`
    )
  }

  updateOrder(id: number, order: Order): Observable<Order> {
    console.log(order);
    return this._httpClient.put<Order>(
      `${this.currURL}/${id}`, order
    );
  }

  addOrder(order: Order, selectedBooks: Book[]): Observable<Order> {
    const body = {
      order: order,
      selectedBooks: selectedBooks
    };
    return this._httpClient.post<Order>(
      `${this.currURL}`, body,
    )
  }

  deleteOrder(id: number): Observable<any> {
    return this._httpClient.delete<any>(
      `${this.currURL}/${id}`
    )
  }
}
