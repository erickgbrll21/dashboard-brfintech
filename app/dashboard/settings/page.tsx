import { cookies } from 'next/headers'
import { getUserFromToken } from '@/lib/auth'

export default async function SettingsPage() {
  const cookieStore = await cookies()
  const token = cookieStore.get('auth-token')?.value
  const user = token ? await getUserFromToken(token) : null

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Configurações
        </h1>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          Configurações do sistema
        </p>
      </div>

      <div className="bg-white dark:bg-gray-800 shadow rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
          Integrações
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          Configure as integrações com APIs de pagamento:
        </p>
        <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-400">
          <li>Cielo - Configure CIELO_MERCHANT_ID e CIELO_API_KEY</li>
          <li>PagSeguro - Configure PAGSEGURO_EMAIL e PAGSEGURO_TOKEN</li>
          <li>Stripe - Configure STRIPE_API_KEY</li>
        </ul>
      </div>
    </div>
  )
}

