import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const propertyId = request.nextUrl.searchParams.get('propertyId')

    if (!propertyId) {
      return NextResponse.json(
        { error: 'Property ID is required' },
        { status: 400 }
      )
    }

    // Mock response - replace with actual Supabase query
    const mockRiskAssessment = {
      propertyId,
      environmental_risk_score: 42,
      structural_risk_score: 35,
      home_health_score: 72,
      risk_factors: [
        'Aging roof (18 years)',
        'Original HVAC system',
        'Minor foundation settling',
        'Flood zone proximity',
      ],
      assessment_date: new Date().toISOString(),
    }

    return NextResponse.json(mockRiskAssessment)
  } catch (error) {
    console.error('Risk assessment error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch risk assessment' },
      { status: 500 }
    )
  }
}
