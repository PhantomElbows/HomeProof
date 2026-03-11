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
    const mockForecasts = {
      propertyId,
      forecasts: [
        {
          component: 'Roof',
          estimated_year: 2028,
          urgency: 'medium',
          estimated_cost: 15000,
        },
        {
          component: 'HVAC System',
          estimated_year: 2027,
          urgency: 'high',
          estimated_cost: 8000,
        },
        {
          component: 'Water Heater',
          estimated_year: 2026,
          urgency: 'high',
          estimated_cost: 2000,
        },
      ],
    }

    return NextResponse.json(mockForecasts)
  } catch (error) {
    console.error('Maintenance forecast error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch forecasts' },
      { status: 500 }
    )
  }
}
