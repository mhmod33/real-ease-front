import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {environment} from '../../environments/environment';
import {Observable} from 'rxjs';
import { TopAgentsResponse } from '../models/top-agents.model';
import { RecentTransactionsResponse } from '../models/recent-transactions.model';
import { TopPropertiesResponse } from '../models/top-properties.model';
import { PropertiesLocationMapResponse } from '../models/properties-location-map';
import { LineChartCardResponse } from '../models/line-chart';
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
  getTopAgents():Observable<TopAgentsResponse>{
    return this.http.get<TopAgentsResponse>(`${this.apiUrl}dashboard/top-agents`);
  }
  getRecentTransactions():Observable<RecentTransactionsResponse>{
    return this.http.get<RecentTransactionsResponse>(`${this.apiUrl}orders/recent`);
  }
  getTopProperties():Observable<TopPropertiesResponse>{
    return this.http.get<TopPropertiesResponse>(`${this.apiUrl}dashboard/top-properties`);
  }
  getPropertyLocationMap():Observable<PropertiesLocationMapResponse>{
    return this.http.get<PropertiesLocationMapResponse>(`${this.apiUrl}dashboard/properties-location-map`);
  }
  getLineChart():Observable<LineChartCardResponse>{
    return this.http.get<LineChartCardResponse>(`${this.apiUrl}dashboard/line-chart-data`);
  }
}
