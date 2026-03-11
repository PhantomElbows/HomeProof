import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const address = request.nextUrl.searchParams.get('address')

    if (!address) {
      return NextResponse.json(
        { error: 'Address parameter is required' },
        { status: 400 }
      )
    }

    // Mock response - replace with actual Supabase query
    const mockResult = {
      property: {
        id: '1',
        address: address,
        city: 'Calgary',
        province: 'AB',
        postal_code: 'T1Y 1Y1',
        latitude: 51.0447,
        longitude: -114.0719,
        property_type: 'Residential',
        year_built: 2005,
        last_assessment_value: 425000,
        lot_size_sqft: 7200,
        building_sqft: 2100,
      },
      found: true,
    }

    return NextResponse.json(mockResult)
  } catch (error) {
    console.error('Property search error:', error)
    return NextResponse.json(
      { error: 'Failed to search properties' },
      { status: 500 }
    )
  }
}
