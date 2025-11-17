import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { logAudit } from '@/lib/audit'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const document = await prisma.document.findUnique({
      where: { id: params.id },
      include: {
        documentType: true,
        createdBy: { select: { id: true, name: true, email: true } },
        issuedBy: { select: { id: true, name: true, email: true } },
        auditLogs: {
          include: { user: { select: { name: true, email: true } } },
          orderBy: { timestamp: 'desc' },
          take: 50,
        },
        signatures: {
          include: { user: { select: { name: true, email: true } } },
          orderBy: { signedAt: 'desc' },
        },
        workflows: {
          include: {
            actions: {
              include: { user: { select: { name: true, email: true } } },
            },
          },
        },
      },
    })

    if (!document) {
      return NextResponse.json({ error: 'Document not found' }, { status: 404 })
    }

    return NextResponse.json(document)
  } catch (error) {
    console.error('Error fetching document:', error)
    return NextResponse.json({ error: 'Failed to fetch document' }, { status: 500 })
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    const oldDocument = await prisma.document.findUnique({ where: { id: params.id } })

    if (!oldDocument) {
      return NextResponse.json({ error: 'Document not found' }, { status: 404 })
    }

    const document = await prisma.document.update({
      where: { id: params.id },
      data: {
        title: body.title,
        version: body.version,
        documentTypeId: body.documentTypeId,
        category: body.category,
        securityLevel: body.securityLevel,
        status: body.status,
        dateOfIssue: body.dateOfIssue ? new Date(body.dateOfIssue) : null,
        issuedById: body.issuedById,
        issuerRole: body.issuerRole,
        effectiveFrom: body.effectiveFrom ? new Date(body.effectiveFrom) : null,
        dateOfNextIssue: body.dateOfNextIssue ? new Date(body.dateOfNextIssue) : null,
        content: body.content,
      },
      include: {
        documentType: true,
        createdBy: { select: { name: true } },
      },
    })

    // Log changes
    const changes = {
      old: oldDocument,
      new: document,
    }

    await logAudit(
      document.id,
      body.userId || 'system',
      'UPDATE',
      changes,
      request.headers.get('x-forwarded-for') || undefined,
      request.headers.get('user-agent') || undefined
    )

    return NextResponse.json(document)
  } catch (error: any) {
    console.error('Error updating document:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to update document' },
      { status: 400 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const document = await prisma.document.findUnique({ where: { id: params.id } })

    if (!document) {
      return NextResponse.json({ error: 'Document not found' }, { status: 404 })
    }

    await prisma.document.delete({ where: { id: params.id } })

    return NextResponse.json({ message: 'Document deleted successfully' })
  } catch (error) {
    console.error('Error deleting document:', error)
    return NextResponse.json({ error: 'Failed to delete document' }, { status: 500 })
  }
}
