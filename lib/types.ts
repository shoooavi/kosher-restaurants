export type CuisineType = 'meat' | 'dairy' | 'parve'
export type RestaurantStatus = 'pending' | 'approved' | 'rejected'
export type CertifierType = 'rabbanut' | 'badatz' | 'mehadrin' | 'other'

export interface Region {
  id: number
  name: string
  name_en: string
}

export interface Certifier {
  id: number
  name: string
  type: CertifierType
  level: string
}

export interface RestaurantCertification {
  id: number
  restaurant_id: string
  certifier_id: number
  certifier?: Certifier
  certificate_number?: string
  valid_until?: string
  notes?: string
}

export interface Review {
  id: string
  restaurant_id: string
  user_id?: string
  rating: number
  title?: string
  body?: string
  created_at: string
}

export interface Restaurant {
  id: string
  name: string
  address: string
  city: string
  region_id: number
  region?: Region
  phone?: string
  website?: string
  google_place_id?: string
  cuisine_type: CuisineType
  restaurant_type: string
  is_glatt: boolean
  chalav_israel: boolean
  bishul_israel: boolean
  pas_israel: boolean
  yashan: boolean
  description?: string
  image_url?: string
  status: RestaurantStatus
  submitted_by?: string
  created_at: string
  updated_at: string
  certifications?: RestaurantCertification[]
  reviews?: Review[]
  avg_rating?: number
}

export interface Filters {
  region?: number
  cuisine_type?: CuisineType
  restaurant_type?: string
  certifier_id?: number
  is_glatt?: boolean
  chalav_israel?: boolean
  search?: string
}
