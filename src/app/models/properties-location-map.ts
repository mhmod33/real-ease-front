export interface PropertiesLocationMapResponse {
  message: string
  top_locations: TopLocation[]
  markers: any[]
}

export interface TopLocation {
  location?: string
  top_properties: number
}

export interface markers {
  id: number
  name: string
  location: string
  price: string
  agent: any
}
