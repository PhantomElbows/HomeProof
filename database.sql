-- Homefax v1 Database Schema

-- Properties Table
CREATE TABLE IF NOT EXISTS properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  address VARCHAR(255) NOT NULL,
  city VARCHAR(100) NOT NULL,
  province VARCHAR(2) NOT NULL,
  postal_code VARCHAR(6) NOT NULL,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  property_type VARCHAR(50),
  year_built INTEGER,
  last_assessment_value DECIMAL(12, 2),
  lot_size_sqft FLOAT,
  building_sqft FLOAT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(address, city, postal_code)
);

-- Owners Table
CREATE TABLE IF NOT EXISTS owners (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  full_name VARCHAR(255),
  phone VARCHAR(20),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Property Claims Table
CREATE TABLE IF NOT EXISTS property_claims (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  owner_id UUID NOT NULL REFERENCES owners(id) ON DELETE CASCADE,
  claim_status VARCHAR(20) DEFAULT 'pending', -- pending, verified, rejected
  claimed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  verified_at TIMESTAMP,
  UNIQUE(property_id, owner_id)
);

-- Maintenance Records Table
CREATE TABLE IF NOT EXISTS maintenance_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  owner_id UUID NOT NULL REFERENCES owners(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  maintenance_type VARCHAR(100),
  date DATE NOT NULL,
  cost DECIMAL(10, 2),
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Documents Table
CREATE TABLE IF NOT EXISTS documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  owner_id UUID NOT NULL REFERENCES owners(id) ON DELETE CASCADE,
  maintenance_record_id UUID REFERENCES maintenance_records(id) ON DELETE SET NULL,
  file_name VARCHAR(255) NOT NULL,
  file_type VARCHAR(50),
  file_url TEXT NOT NULL,
  file_size_bytes BIGINT,
  uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Risk Assessment Table
CREATE TABLE IF NOT EXISTS risk_assessments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  environmental_risk_score INTEGER DEFAULT 0,
  structural_risk_score INTEGER DEFAULT 0,
  home_health_score INTEGER DEFAULT 0,
  risk_factors TEXT[],
  assessment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(property_id)
);

-- Indexes for better query performance
CREATE INDEX idx_properties_address ON properties(address, city);
CREATE INDEX idx_properties_postal ON properties(postal_code);
CREATE INDEX idx_property_claims_owner ON property_claims(owner_id);
CREATE INDEX idx_property_claims_property ON property_claims(property_id);
CREATE INDEX idx_maintenance_property ON maintenance_records(property_id);
CREATE INDEX idx_maintenance_owner ON maintenance_records(owner_id);
CREATE INDEX idx_documents_property ON documents(property_id);
CREATE INDEX idx_documents_maintenance ON documents(maintenance_record_id);
CREATE INDEX idx_risk_property ON risk_assessments(property_id);
