import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl
    const documentId = searchParams.get('documentId')

    const where = documentId ? { documentId } : {}

    const auditLogs = await prisma.auditLog.findMany({
      where,
      include: {
        user: { select: { name: true, email: true } },
        document: { select: { title: true, documentNumber: true } },
      },
      orderBy: { timestamp: 'desc' },
      take: 100,
    })

    return NextResponse.json(auditLogs)
  } catch (error) {
    console.error('Error fetching audit logs:', error)
    return NextResponse.json([])
  }
}
