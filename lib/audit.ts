import { prisma } from './prisma'

export async function logAudit(
  documentId: string,
  userId: string,
  action: string,
  changes: any,
  ipAddress?: string,
  userAgent?: string
) {
  return prisma.auditLog.create({
    data: {
      documentId,
      userId,
      action,
      changes: JSON.stringify(changes),
      ipAddress,
      userAgent,
    },
  })
}

export async function createSignature(
  documentId: string,
  userId: string,
  reason: string,
  meaning: string,
  ipAddress?: string
) {
  const hash = Buffer.from(
    `${documentId}${userId}${Date.now()}${reason}${meaning}`
  ).toString('base64')

  return prisma.signature.create({
    data: {
      documentId,
      userId,
      reason,
      meaning,
      hash,
      ipAddress,
      verified: true,
    },
  })
}
