import { cookies } from 'next/headers'
import { getUserFromToken } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import StatsCards from '@/components/dashboard/StatsCards'
import SalesChart from '@/components/dashboard/SalesChart'
import PaymentMethodChart from '@/components/dashboard/PaymentMethodChart'
import RecentTransactions from '@/components/dashboard/RecentTransactions'
import { formatCurrency } from '@/lib/utils'

async function getDashboardData() {
  const now = new Date()
  const startOfDay = new Date(now.setHours(0, 0, 0, 0))
  const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()))
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1)

  // Total de vendas do dia
  const salesToday = await prisma.transaction.aggregate({
    where: {
      status: 'APPROVED',
      createdAt: { gte: startOfDay },
    },
    _sum: { amount: true },
  })

  // Total de vendas da semana
  const salesWeek = await prisma.transaction.aggregate({
    where: {
      status: 'APPROVED',
      createdAt: { gte: startOfWeek },
    },
    _sum: { amount: true },
  })

  // Total de vendas do mês
  const salesMonth = await prisma.transaction.aggregate({
    where: {
      status: 'APPROVED',
      createdAt: { gte: startOfMonth },
    },
    _sum: { amount: true },
  })

  // Total de transações
  const totalTransactions = await prisma.transaction.count({
    where: {
      status: 'APPROVED',
    },
  })

  // Ticket médio
  const avgTicket = await prisma.transaction.aggregate({
    where: {
      status: 'APPROVED',
    },
    _avg: { amount: true },
  })

  // Vendas por forma de pagamento
  const salesByPaymentMethod = await prisma.transaction.groupBy({
    by: ['paymentMethod'],
    where: {
      status: 'APPROVED',
    },
    _sum: {
      amount: true,
    },
  })

  // Transações recentes
  const recentTransactions = await prisma.transaction.findMany({
    take: 10,
    orderBy: { createdAt: 'desc' },
    include: {
      user: {
        select: {
          name: true,
          email: true,
        },
      },
    },
  })

  // Dados para gráfico de vendas diárias (últimos 7 dias)
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() - (6 - i))
    return date
  })

  const dailySales = await Promise.all(
    last7Days.map(async (date) => {
      const start = new Date(date.setHours(0, 0, 0, 0))
      const end = new Date(date.setHours(23, 59, 59, 999))
      const sales = await prisma.transaction.aggregate({
        where: {
          status: 'APPROVED',
          createdAt: { gte: start, lte: end },
        },
        _sum: { amount: true },
      })
      return {
        date: date.toISOString().split('T')[0],
        sales: sales._sum.amount || 0,
      }
    })
  )

  return {
    totalSalesToday: salesToday._sum.amount || 0,
    totalSalesWeek: salesWeek._sum.amount || 0,
    totalSalesMonth: salesMonth._sum.amount || 0,
    totalTransactions,
    averageTicket: avgTicket._avg.amount || 0,
    salesByPaymentMethod: salesByPaymentMethod.map((item) => ({
      method: item.paymentMethod,
      total: item._sum.amount || 0,
    })),
    recentTransactions,
    dailySales,
  }
}

export default async function DashboardPage() {
  const cookieStore = await cookies()
  const token = cookieStore.get('auth-token')?.value
  const user = token ? await getUserFromToken(token) : null

  const data = await getDashboardData()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Dashboard
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Bem-vindo de volta, {user?.name}!
        </p>
      </div>

      <StatsCards
        totalSalesToday={data.totalSalesToday}
        totalSalesWeek={data.totalSalesWeek}
        totalSalesMonth={data.totalSalesMonth}
        averageTicket={data.averageTicket}
        totalTransactions={data.totalTransactions}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SalesChart data={data.dailySales} />
        <PaymentMethodChart data={data.salesByPaymentMethod} />
      </div>

      <RecentTransactions transactions={data.recentTransactions} />
    </div>
  )
}

