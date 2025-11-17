import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const workflows = await prisma.workflow.findMany({
      include: {
        document: { select: { title: true, documentNumber: true } },
        actions: {
          include: { user: { select: { name: true, email: true } } },
          orderBy: { stage: 'asc' },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(workflows)
  } catch (error) {
    console.error('Error fetching workflows:', error)
    return NextResponse.json([])
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const workflow = await prisma.workflow.create({
      data: {
        documentId: body.documentId,
        name: body.name,
        totalStages: body.totalStages || 1,
        actions: {
          create: body.actions || [],
        },
      },
      include: {
        document: { select: { title: true } },
        actions: true,
      },
    })

    return NextResponse.json(workflow, { status: 201 })
  } catch (error: any) {
    console.error('Error creating workflow:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to create workflow' },
      { status: 400 }
    )
  }
}
