export interface Property {
  id: string
  address: string
  city: string
  province: string
  postal_code: string
  latitude: number
  longitude: number
  property_type: string
  year_built: number
  last_assessment_value: number
  lot_size_sqft: number
  building_sqft: number
  created_at: string
  updated_at: string
}

export interface Owner {
  id: string
  email: string
  full_name: string
  phone: string
  created_at: string
  updated_at: string
}

export interface PropertyClaim {
  id: string
  property_id: string
  owner_id: string
  claim_status: 'pending' | 'verified' | 'rejected'
  claimed_at: string
  verified_at: string | null
}

export interface MaintenanceRecord {
  id: string
  property_id: string
  owner_id: string
  title: string
  description: string
  maintenance_type: string
  date: string
  cost: number | null
  notes: string | null
  created_at: string
  updated_at: string
}

export interface Document {
  id: string
  property_id: string
  owner_id: string
  maintenance_record_id: string | null
  file_name: string
  file_type: string
  file_url: string
  uploaded_at: string
}

export interface RiskAssessment {
  id: string
  property_id: string
  environmental_risk_score: number
  structural_risk_score: number
  home_health_score: number
  risk_factors: string[]
  assessment_date: string
  updated_at: string
}

export interface PropertySearchResult {
  property: Property
  risk_assessment: RiskAssessment | null
  claim_status: PropertyClaim | null
  maintenance_count: number
}
