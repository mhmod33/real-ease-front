import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {environment} from '../../environments/environment';
import {Observable} from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  apiUrl =environment.apiUrl;
  constructor (
    private http: HttpClient
  ){}

  kpiCards():Observable<any>{
    return this.http.get<any>(`${this.apiUrl}dashboard/kpi-card`);
  }
  singleCard():Observable<any>{
    return this.http.get<any>(`${this.apiUrl}dashboard/properties-overview-card`);
  }
  getTopAgents():Observable<any>{
    return this.http.get<any>(`${this.apiUrl}dashboard/top-agents`);
  }
}
