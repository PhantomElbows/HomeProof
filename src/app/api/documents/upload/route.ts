import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { propertyId, fileName, fileType, fileUrl } = await request.json()

    if (!propertyId || !fileName) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Mock response - replace with actual Supabase document upload
    const mockUpload = {
      id: Math.random().toString(36).substring(7),
      propertyId,
      fileName,
      fileType,
      fileUrl,
      uploaded_at: new Date().toISOString(),
    }

    return NextResponse.json(mockUpload, { status: 201 })
  } catch (error) {
    console.error('Document upload error:', error)
    return NextResponse.json(
      { error: 'Failed to upload document' },
      { status: 500 }
    )
  }
}
