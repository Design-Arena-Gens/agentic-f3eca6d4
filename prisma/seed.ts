import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Create document types
  const documentTypes = [
    { type: 'Manual', description: 'Comprehensive operational manuals' },
    { type: 'Procedure', description: 'Standard operating procedures' },
    { type: 'Process', description: 'Process documentation' },
    { type: 'Work Instruction', description: 'Detailed work instructions' },
    { type: 'Policy', description: 'Company policies' },
    { type: 'Checklist', description: 'Quality checklists' },
    { type: 'Format', description: 'Document formats' },
    { type: 'Template', description: 'Document templates' },
    { type: 'Masters', description: 'Master documents' },
  ]

  console.log('Seeding document types...')
  for (const dt of documentTypes) {
    await prisma.documentType.upsert({
      where: { type: dt.type },
      update: {},
      create: dt,
    })
  }

  // Create a system user
  const systemUser = await prisma.user.upsert({
    where: { email: 'system@pharma-dms.com' },
    update: {},
    create: {
      email: 'system@pharma-dms.com',
      password: 'system',
      name: 'System Administrator',
      role: 'Admin',
      department: 'IT',
      active: true,
    },
  })

  console.log('Seeding completed!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
