import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const totalDocuments = await prisma.document.count()
    const activeWorkflows = await prisma.workflow.count({
      where: { status: { in: ['Pending', 'In Progress'] } },
    })
    const pendingApprovals = await prisma.workflowAction.count({
      where: { status: 'Pending' },
    })
    const recentActivities = await prisma.auditLog.count({
      where: {
        timestamp: {
          gte: new Date(Date.now() - 24 * 60 * 60 * 1000), // Last 24 hours
        },
      },
    })

    return NextResponse.json({
      totalDocuments,
      activeWorkflows,
      pendingApprovals,
      recentActivities,
    })
  } catch (error) {
    console.error('Error fetching stats:', error)
    return NextResponse.json({
      totalDocuments: 0,
      activeWorkflows: 0,
      pendingApprovals: 0,
      recentActivities: 0,
    })
  }
}
