import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Vertex } from '../Models/Vertex.model';
import { environment } from "../environments/environment";


@Injectable({
  providedIn: 'root'
})
export class NodeService {

  currURL=`${environment.baseURL}/Node`

  constructor(private _httpClient: HttpClient) { }
  getNodeByOrder():Observable<Vertex[]>{
    return this._httpClient.get<Vertex[]>(
      `${this.currURL}`
    );
  }
  getNodeByBook(id:number):Observable<Node>{
    return this._httpClient.get<Node>(
    `${this.currURL}/${id}`
    );
  }
}
