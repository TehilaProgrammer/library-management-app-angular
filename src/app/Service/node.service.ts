import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from "../environments/environment";
import { TrackModel } from '../Models/Track.model';
import { Order } from '../Models/Order.model';
import { NodeSummaryDto } from '../Models/NodeSummaryDto.model';


@Injectable({
  providedIn: 'root'
})
export class NodeService {

  currURL = `${environment.baseURL}/Node`

  constructor(private _httpClient: HttpClient) { }

  getNodeByOrder(order: Order): Observable<TrackModel[]> {
    return this._httpClient.post<TrackModel[]>(
      `${this.currURL}`, order, {
      headers: { 'Content-Type': 'application/json' }
    });
  }

  getNodeByBook(id: number): Observable<Node> {
    return this._httpClient.get<Node>(
      `${this.currURL}/${id}`
    );
  }

  getNodeById(id: number): Observable<NodeSummaryDto> {
    return this._httpClient.get<NodeSummaryDto>(
      `${this.currURL}/schema/${id}`
    );
  }

  getAllNodes(): Observable<NodeSummaryDto[]> {
    return this._httpClient.get<NodeSummaryDto[]>(
      `${this.currURL}`
    )
  }

}
