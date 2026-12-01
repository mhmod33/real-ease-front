export interface RecentTransactionsResponse {
  message: string
  data: RecentTransactions[]
}

export interface RecentTransactions {
  id: number
  order_number: string
  property: Property
  owner: string
  client: Client
  status: string
  created_at: string
  updated_at: string
}

export interface Property {
  id: number
  name: string
  location: string
  price: string
  agent: any
}

export interface Client {
  id: number
  name: string
  email: string
  phone: any
}
