import { cookies } from 'next/headers'
import { getUserFromToken } from '@/lib/auth'

export default async function ReportsPage() {
  const cookieStore = await cookies()
  const token = cookieStore.get('auth-token')?.value
  const user = token ? await getUserFromToken(token) : null

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Relatórios
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Relatórios detalhados de vendas e transações
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 shadow rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <p className="text-gray-600 dark:text-gray-400">
          Esta página está em desenvolvimento. Em breve você poderá gerar relatórios personalizados.
        </p>
      </div>
    </div>
  )
}

