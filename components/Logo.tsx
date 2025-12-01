import Link from 'next/link'

export default function Logo() {
  return (
    <Link href="/" className="flex items-center space-x-3">
      <div className="flex items-center justify-center w-12 h-12 bg-gray-900 dark:bg-white rounded-lg">
        <span className="text-white dark:text-gray-900 font-bold text-xl">BR</span>
      </div>
      <div className="flex flex-col">
        <span className="text-2xl font-bold text-gray-900 dark:text-white">
          BR Fintech
        </span>
        <span className="text-xs text-gray-500 dark:text-gray-400 -mt-1">
          Dashboard de Vendas
        </span>
      </div>
    </Link>
  )
}

