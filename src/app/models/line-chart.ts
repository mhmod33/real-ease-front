export interface LineChartCardResponse {
  message: string
  data: ChartData[]
}

export interface ChartData {
  month: string
  Sales: number
  totalRevenue: number
}
