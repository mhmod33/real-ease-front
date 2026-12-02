export interface TopPropertiesResponse {
  message: string
  data: TopProperty[]
}

export interface TopProperty {
  id: number
  created_at: string
  updated_at: string
  name: string
  price: string
  features: string[]
  description: string
  location: string
  latitude: any
  longitude: any
  type: string
  contract_type: string
  status: string
  image?: string
  images: string[]
  user_id: number
  rate: string
  total_ratings: number
  average_rating?: string
}
