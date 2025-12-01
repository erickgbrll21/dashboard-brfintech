import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...')

  // Criar usuário administrador
  const adminPassword = await bcrypt.hash('admin123', 10)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@brfintech.com' },
    update: {},
    create: {
      name: 'Administrador',
      email: 'admin@brfintech.com',
      password: adminPassword,
      role: 'ADMIN',
      isActive: true,
    },
  })
  console.log('✅ Usuário administrador criado:', admin.email)

  // Criar usuário comum
  const userPassword = await bcrypt.hash('user123', 10)
  const user = await prisma.user.upsert({
    where: { email: 'user@brfintech.com' },
    update: {},
    create: {
      name: 'Usuário Teste',
      email: 'user@brfintech.com',
      password: userPassword,
      role: 'USER',
      isActive: true,
    },
  })
  console.log('✅ Usuário comum criado:', user.email)

  // Criar transações de exemplo
  const paymentMethods = ['CREDIT_CARD', 'DEBIT_CARD', 'PIX', 'BANK_SLIP', 'WALLET']
  const statuses = ['APPROVED', 'PENDING', 'DENIED', 'CANCELLED']
  const cardBrands = ['VISA', 'MASTERCARD', 'ELO', 'AMEX', 'HIPERCARD']

  const transactions = []
  const now = new Date()

  for (let i = 0; i < 50; i++) {
    const daysAgo = Math.floor(Math.random() * 30)
    const createdAt = new Date(now)
    createdAt.setDate(createdAt.getDate() - daysAgo)
    createdAt.setHours(Math.floor(Math.random() * 24))
    createdAt.setMinutes(Math.floor(Math.random() * 60))

    const paymentMethod = paymentMethods[Math.floor(Math.random() * paymentMethods.length)]
    const status = statuses[Math.floor(Math.random() * statuses.length)]
    const amount = Math.random() * 5000 + 10 // Entre R$ 10 e R$ 5010
    const transactionCode = `TXN${Date.now()}${Math.random().toString(36).substr(2, 9).toUpperCase()}`

    const transaction = await prisma.transaction.create({
      data: {
        transactionCode,
        amount: Math.round(amount * 100) / 100,
        status: status as any,
        paymentMethod: paymentMethod as any,
        cardBrand: ['CREDIT_CARD', 'DEBIT_CARD'].includes(paymentMethod)
          ? (cardBrands[Math.floor(Math.random() * cardBrands.length)] as any)
          : null,
        userId: Math.random() > 0.5 ? admin.id : user.id,
        createdAt,
      },
    })

    transactions.push(transaction)
  }

  console.log(`✅ ${transactions.length} transações de exemplo criadas`)

  console.log('🎉 Seed concluído com sucesso!')
  console.log('\n📝 Credenciais de acesso:')
  console.log('Admin: admin@brfintech.com / admin123')
  console.log('User: user@brfintech.com / user123')
}

main()
  .catch((e) => {
    console.error('❌ Erro ao executar seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })

