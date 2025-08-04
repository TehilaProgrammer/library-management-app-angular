import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Client } from '../Models/Client.model';
import { Observable } from 'rxjs';
import { environment } from "../environments/environment";


@Injectable({
  providedIn: 'root'
})
export class CleintService {

  currURL = `${environment.baseURL}/Client`

  constructor(private _httpClient: HttpClient) { }
  getClient(): Observable<Client[]> {
    return this._httpClient.get<Client[]>(
      `${this.currURL}`
    );
  }
  getClientById(id: number): Observable<Client> {
    return this._httpClient.get<Client>(
      `${this.currURL}/${id}`
    );
  }
  updateClient(id: number, Client: Client): Observable<Client> {
    return this._httpClient.put<Client>(
      `${this.currURL}/${id}`, Client
    );
  }
  addClient(Client: Client): Observable<Client> {
    return this._httpClient.post<Client>(
      `${this.currURL}`, Client
    )
  }
  deleteClient(id: number): Observable<any> {
    return this._httpClient.delete<any>(
      `${this.currURL}/${id}`
    )
  }
}
