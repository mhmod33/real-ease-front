export interface TopAgentsResponse {
  message: string
  data: TopAgents[]
}

export interface TopAgents {
  id: number
  name: string
  email: string
  email_verified_at: any
  avatar: any
  cover_photo: any
  google_id: any
  role: string
  type: string
  age: number
  gender: string
  agency: string
  location: string
  description: string
  phone: string
  whatsapp_phone: string
  personal_website: any
  social_media: any[]
  created_at: string
  updated_at: string
  total_ratings: number
  average_rating: any
}
