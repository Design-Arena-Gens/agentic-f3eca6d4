import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { logAudit } from '@/lib/audit'

export async function GET() {
  try {
    const documents = await prisma.document.findMany({
      include: {
        documentType: true,
        createdBy: { select: { id: true, name: true, email: true } },
        issuedBy: { select: { id: true, name: true, email: true } },
      },
      orderBy: { dateCreated: 'desc' },
    })

    return NextResponse.json(documents)
  } catch (error) {
    console.error('Error fetching documents:', error)
    return NextResponse.json([])
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const document = await prisma.document.create({
      data: {
        title: body.title,
        documentNumber: body.documentNumber,
        version: body.version || '1.0',
        createdById: body.createdById || 'system',
        documentTypeId: body.documentTypeId,
        category: body.category,
        securityLevel: body.securityLevel,
        status: body.status || 'Draft',
        dateOfIssue: body.dateOfIssue ? new Date(body.dateOfIssue) : null,
        issuedById: body.issuedById || null,
        issuerRole: body.issuerRole || null,
        effectiveFrom: body.effectiveFrom ? new Date(body.effectiveFrom) : null,
        dateOfNextIssue: body.dateOfNextIssue ? new Date(body.dateOfNextIssue) : null,
        content: body.content || null,
      },
      include: {
        documentType: true,
        createdBy: { select: { name: true } },
      },
    })

    // Log audit trail
    await logAudit(
      document.id,
      body.createdById || 'system',
      'CREATE',
      { document },
      request.headers.get('x-forwarded-for') || undefined,
      request.headers.get('user-agent') || undefined
    )

    return NextResponse.json(document, { status: 201 })
  } catch (error: any) {
    console.error('Error creating document:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to create document' },
      { status: 400 }
    )
  }
}
