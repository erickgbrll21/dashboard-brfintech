import { cookies } from 'next/headers'
import { getUserFromToken } from '@/lib/auth'
import { prisma } from '@/lib/prisma'
import TransactionsTable from '@/components/transactions/TransactionsTable'
import TransactionFilters from '@/components/transactions/TransactionFilters'

interface SearchParams {
  status?: string
  paymentMethod?: string
  startDate?: string
  endDate?: string
  minAmount?: string
  maxAmount?: string
  page?: string
}

async function getTransactions(searchParams: SearchParams) {
  const page = parseInt(searchParams.page || '1')
  const pageSize = 20
  const skip = (page - 1) * pageSize

  const where: any = {}

  if (searchParams.status) {
    where.status = searchParams.status
  }

  if (searchParams.paymentMethod) {
    where.paymentMethod = searchParams.paymentMethod
  }

  if (searchParams.startDate || searchParams.endDate) {
    where.createdAt = {}
    if (searchParams.startDate) {
      where.createdAt.gte = new Date(searchParams.startDate)
    }
    if (searchParams.endDate) {
      where.createdAt.lte = new Date(searchParams.endDate)
    }
  }

  if (searchParams.minAmount || searchParams.maxAmount) {
    where.amount = {}
    if (searchParams.minAmount) {
      where.amount.gte = parseFloat(searchParams.minAmount)
    }
    if (searchParams.maxAmount) {
      where.amount.lte = parseFloat(searchParams.maxAmount)
    }
  }

  const [transactions, total] = await Promise.all([
    prisma.transaction.findMany({
      where,
      skip,
      take: pageSize,
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: {
            name: true,
            email: true,
          },
        },
      },
    }),
    prisma.transaction.count({ where }),
  ])

  return {
    transactions,
    pagination: {
      page,
      pageSize,
      total,
      totalPages: Math.ceil(total / pageSize),
    },
  }
}

export default async function TransactionsPage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  const cookieStore = await cookies()
  const token = cookieStore.get('auth-token')?.value
  const user = token ? await getUserFromToken(token) : null

  const { transactions, pagination } = await getTransactions(searchParams)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Transações
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Visualize e filtre todas as transações
        </p>
      </div>

      <TransactionFilters />

      <TransactionsTable
        transactions={transactions}
        pagination={pagination}
      />
    </div>
  )
}

