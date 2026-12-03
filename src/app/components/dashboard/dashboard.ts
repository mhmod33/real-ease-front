import { Component } from '@angular/core';
import * as Highcharts from 'highcharts';
import 'highcharts/modules/map';
import { Router, RouterLink } from '@angular/router';
import { DashboardService } from '../../services/dashboard.service';
import {ChangeDetectorRef} from '@angular/core';
import { TopAgentsResponse } from '../../models/top-agents.model';
import { RecentTransactionsResponse } from '../../models/recent-transactions.model';
import { TopPropertiesResponse } from '../../models/top-properties.model';
import { DatePipe, NgClass } from '@angular/common';
import { PropertiesLocationMapResponse } from '../../models/properties-location-map';
import { LineChartCardResponse } from '../../models/line-chart';
@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, DatePipe, NgClass],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  readonly ratingStars = [1, 2, 3, 4, 5];
  topAgentsLoading: boolean = false;
  kpiCards:{
    "totalRevenue": 0,
    "totalClients": 0,
    "realEstateForSale": 0
  }={
    "totalRevenue": 0,
    "totalClients": 0,
    "realEstateForSale": 0
  }
  topAgents:TopAgentsResponse={'message': '', 'data': []};
  allProperties: number = 0;
  topProperties:TopPropertiesResponse={'message': '', 'data': []};
  recentTransactions:RecentTransactionsResponse={'message': '', 'data': []};
  propertiesLocationMap:PropertiesLocationMapResponse={'message': '', 'top_locations': [], 'markers': []};
  lineChartCard:LineChartCardResponse={'message': '', 'data': []};

  chartRevenue: number[] = [];
  chartSales: number[] = [];

  recentTransactionsLoading: boolean = false;
  topPropertiesLoading: boolean = false;
  lineChartLoading: boolean = false;
  propertiesLocationMapLoading: boolean = false;

  constructor(private router: Router,
    private dashboardService:DashboardService,
    private cdr: ChangeDetectorRef
  ) {
    (async () => {

    const topology = await fetch(
        'https://code.highcharts.com/mapdata/custom/world.topo.json'
    ).then(response => response.json());

    const data = await fetch('https://www.highcharts.com/samples/data/world-population-density.json')
        .then(response => response.json());

    // Prevent logarithmic errors in color calculation
    data.forEach(function (p:any) {
        p.value = (p.value < 1 ? 1 : p.value);
    });

    // Initialize the chart
    (Highcharts as any).mapChart('container', {
        chart: {
          map: topology,
          backgroundColor: '#EEF2F7' 
      },

        title: {
            text: '',
            align: 'left'
        },

        mapNavigation: {
            enabled: false,
            enableDoubleClickZoomTo: false,
            legend: {
              enabled: false  ,
            }
            // buttonOptions: {
            //     verticalAlign: 'bottom'
            // }
        },

        mapView: {
            fitToGeometry: {
                type: 'MultiPoint',
                coordinates: [
                    // Morocco west
                    [-17, 38],
                    // Oman east
                    [60, 12],
                    // Syria north
                    [42, 37],
                    // Yemen south
                    [45, 12]
                ]            
              }
        },

        colorAxis: {
            min: 10,
            max: 1000,
            type: 'logarithmic',
            minColor: '#D5D5D5',
            maxColor: '#9E9E9E',
            showInLegend: false
        },

        series: [{
          data: data.map((p: any) => {
              if (p.code3 === 'ISR') p['name'] = 'Palestine';
              return p;
          }),
          joinBy: ['iso-a3', 'code3'],
          name: 'Population density',
          tooltip: { valueSuffix: '/km²' },
          nullColor: '#E2E5EC',        
          borderColor: '#ffffff',      
          borderWidth: 1.5,
      
          states: {
              hover: {
                  color: '#1A3A6E'    
              }
          }
      }, {
          type: 'mappoint',
          name: 'Locations',
          enableMouseTracking: false,
          shadow: {
              color: 'rgba(0,0,0,0.15)',
              offsetX: 0,
              offsetY: 3,
              width: 5
          },
          data: [
              // 1. Turkey (top-most): large dark grey dot
              { lat: 39.9, lon: 32.8, color: '#3E4043', marker: { radius: 10, lineColor: '#ffffff', lineWidth: 3 } },
              // 2. Iraq/Syria (top-center): medium orange dot
              { lat: 33.3, lon: 44.3, color: '#ee8c3a', marker: { radius: 8, lineColor: '#ffffff', lineWidth: 3 } },
              // 3. Northeast Iran (top-right): medium orange dot
              { lat: 35.7, lon: 51.3, color: '#ee8c3a', marker: { radius: 8, lineColor: '#ffffff', lineWidth: 3 } },
              // 4. Egypt (left-center): small dark grey dot
              { lat: 30.0, lon: 31.2, color: '#3E4043', marker: { radius: 6, lineColor: '#ffffff', lineWidth: 2.5 } },
              // 5. Saudi Arabia (center-right): large dark grey dot
              { lat: 24.0, lon: 45.0, color: '#3E4043', marker: { radius: 12, lineColor: '#ffffff', lineWidth: 3.5 } },
              // 6. Sudan (lower-left): medium orange dot
              { lat: 15.5, lon: 32.5, color: '#ee8c3a', marker: { radius: 8, lineColor: '#ffffff', lineWidth: 3 } },
              // 7. Yemen (lower-right): small dark grey dot
              { lat: 15.3, lon: 44.2, color: '#3E4043', marker: { radius: 6, lineColor: '#ffffff', lineWidth: 2.5 } },
              // 8. Oman (east): medium orange dot
              { lat: 22.0, lon: 57.0, color: '#ee8c3a', marker: { radius: 7, lineColor: '#ffffff', lineWidth: 2.5 } },
              // 9. Far East (tiny dark grey dot)
              { lat: 30.0, lon: 60.0, color: '#3E4043', marker: { radius: 4, lineColor: '#ffffff', lineWidth: 2 } }
          ]
      }]
    });
  })();
  }
  ngOnInit(){
    this.getKpiCard();
    this.getSingleCard();
    this.getTopAgents();
    this.getRecentTransactions();
    this.getTopProperties();
    this.getPropertyLocationMap();
    this.getLineChart();
  }
  getKpiCard(){
    this.dashboardService.kpiCards().subscribe({
      next:(res)=>{
        this.kpiCards=res
        this.cdr.markForCheck();
        this.cdr.detectChanges();
      },
      error:(err)=>{console.error(err)}
    })
  }
  goToAgent(id: number): void {
    this.router.navigate(['/agents', id]);
  }
  getStarFill(rating: unknown, starIndex: number): string {
    const numericRating = Number(rating);
    const fill = Number.isFinite(numericRating)
      ? Math.max(0, Math.min(1, numericRating - starIndex + 1))
      : 0;
    return `${fill * 100}%`;
  }
  getSingleCard(){
    this.dashboardService.singleCard().subscribe({
      next:(res)=>{
        this.allProperties=res.total_properties;
        this.cdr.detectChanges();
        this.cdr.markForCheck();
      },
      error:(err)=>{console.error(err)}
    })
  }
  getTopAgents(){
    this.topAgentsLoading = true;
    this.dashboardService.getTopAgents().subscribe({

      next:(res)=>{
        this.topAgents=res;
        this.topAgentsLoading = false;
        this.cdr.detectChanges();
        this.cdr.markForCheck();
      },
      error:(err)=>{console.error(err)}
    })
  }
  getRecentTransactions(){
    this.recentTransactionsLoading = true;
    this.dashboardService.getRecentTransactions().subscribe({
      next:(res)=>{
        this.recentTransactions = res;
        this.recentTransactionsLoading = false;
        this.cdr.detectChanges();
      },
      error:(err)=>{console.error(err)}
    })
  }
  getTopProperties(){
    this.topPropertiesLoading = true;
    this.dashboardService.getTopProperties().subscribe({
      next:(res)=>{
        this.topProperties = res;
        this.topPropertiesLoading = false;
        this.cdr.detectChanges();
      },
      error:(err)=>{console.error(err)}
    })
  }
  getPropertyLocationMap(){
    this.propertiesLocationMapLoading = true;
    this.dashboardService.getPropertyLocationMap().subscribe({
      next:(res)=>{
        this.propertiesLocationMapLoading = false;
        this.propertiesLocationMap = res;
        this.cdr.detectChanges();
      },
      error:(err)=>{console.error(err)}
    })
  }
  getMaxTopProperties(): number {
    if (!this.propertiesLocationMap.top_locations || this.propertiesLocationMap.top_locations.length === 0) {
      return 0;
    }
    return Math.max(...this.propertiesLocationMap.top_locations.map((loc) => loc.top_properties));
  }
  getLineChart(){
    this.lineChartLoading = true;

    this.dashboardService.getLineChart().subscribe({
      next:(res)=>{
        this.lineChartLoading = false;
        this.lineChartCard = res;
        this.chartRevenue = this.lineChartCard.data.map((item) => item.totalRevenue);
        this.chartSales = this.lineChartCard.data.map((item) => item.Sales);
        console.log('Line Chart Sales:', this.chartSales);
        console.log('Line Chart Revenue:', this.chartRevenue);

        console.log('Line Chart Data:', this.lineChartCard.data);
        Highcharts.chart('container-chart', {
          chart: {
            type: 'spline',
            backgroundColor: '#ffffff'
          },
          title: { text: '' },
          subtitle: { text: '' },
          xAxis: {
            categories: this.lineChartCard.data.map((item) => item.month),
            reversed: true,
            lineColor: 'transparent',
            tickColor: 'transparent',
            labels: {
              style: { color: '#999', fontSize: '12px' }
            }
          },
          yAxis: {
            title: { text: '' },
            opposite: true,
            gridLineDashStyle: 'Dot',
            gridLineColor: '#cccccc',
            labels: {
              style: { color: '#999' }
            }
          },
          legend: {
            enabled: true,
            align: 'center',
            verticalAlign: 'bottom',
            symbolWidth: 30,
            itemStyle: { color: '#555', fontWeight: 'normal' }
          },
          tooltip: { enabled: false },
          plotOptions: {
            spline: {
              lineWidth: 5.5,
              marker: { enabled: false },
              shadow: {
                color: 'rgba(0,0,0,0.15)',
                offsetX: 0,
                offsetY: 4,
                opacity: 0.3,
                width: 8
              }
            }
          },
          series: [
            {
              type: 'spline',
              name: 'الايرادات',
              color: '#E8923A',
              data: this.chartRevenue
            },
            {
              type: 'spline',
              name: 'اجمالي المبيعات',
              color: '#1B3A6B',
              data: this.chartSales
            }
          ]
        });
        this.cdr.detectChanges();
      },
      error:(err)=>{console.error(err)}
    })
  }
}

      