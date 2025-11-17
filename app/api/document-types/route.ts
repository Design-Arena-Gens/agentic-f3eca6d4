import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const documentTypes = await prisma.documentType.findMany({
      orderBy: { type: 'asc' },
    })

    return NextResponse.json(documentTypes)
  } catch (error) {
    console.error('Error fetching document types:', error)
    return NextResponse.json([])
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const documentType = await prisma.documentType.create({
      data: {
        type: body.type,
        description: body.description,
      },
    })

    return NextResponse.json(documentType, { status: 201 })
  } catch (error: any) {
    console.error('Error creating document type:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to create document type' },
      { status: 400 }
    )
  }
}
