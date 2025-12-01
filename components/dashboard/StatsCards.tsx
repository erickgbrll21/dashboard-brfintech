import { TrendingUp, DollarSign, CreditCard, ShoppingCart } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'

interface StatsCardsProps {
  totalSalesToday: number
  totalSalesWeek: number
  totalSalesMonth: number
  averageTicket: number
  totalTransactions: number
}

export default function StatsCards({
  totalSalesToday,
  totalSalesWeek,
  totalSalesMonth,
  averageTicket,
  totalTransactions,
}: StatsCardsProps) {
  const stats = [
    {
      name: 'Vendas Hoje',
      value: formatCurrency(totalSalesToday),
      icon: DollarSign,
      change: '+12.5%',
      changeType: 'positive' as const,
    },
    {
      name: 'Vendas da Semana',
      value: formatCurrency(totalSalesWeek),
      icon: TrendingUp,
      change: '+8.2%',
      changeType: 'positive' as const,
    },
    {
      name: 'Vendas do Mês',
      value: formatCurrency(totalSalesMonth),
      icon: ShoppingCart,
      change: '+15.3%',
      changeType: 'positive' as const,
    },
    {
      name: 'Ticket Médio',
      value: formatCurrency(averageTicket),
      icon: CreditCard,
      change: '+5.1%',
      changeType: 'positive' as const,
    },
    {
      name: 'Total de Transações',
      value: totalTransactions.toLocaleString('pt-BR'),
      icon: CreditCard,
      change: '+10.2%',
      changeType: 'positive' as const,
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
      {stats.map((stat) => (
        <div
          key={stat.name}
          className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg border border-gray-200 dark:border-gray-700"
        >
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <stat.icon className="h-6 w-6 text-gray-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 dark:text-gray-400 truncate">
                    {stat.name}
                  </dt>
                  <dd className="flex items-baseline">
                    <div className="text-2xl font-semibold text-gray-900 dark:text-white">
                      {stat.value}
                    </div>
                  </dd>
                </dl>
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-center text-sm">
                <span
                  className={`font-medium ${
                    stat.changeType === 'positive'
                      ? 'text-green-600 dark:text-green-400'
                      : 'text-red-600 dark:text-red-400'
                  }`}
                >
                  {stat.change}
                </span>
                <span className="ml-2 text-gray-500 dark:text-gray-400">
                  vs. período anterior
                </span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

