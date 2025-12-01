'use client'

import { Bell, Search, User } from 'lucide-react'
import Link from 'next/link'

interface HeaderProps {
  userName?: string
  userEmail?: string
}

export default function Header({ userName, userEmail }: HeaderProps) {
  return (
    <header className="md:ml-64 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
      <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        <div className="flex-1 flex items-center">
          <div className="w-full max-w-lg">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Buscar transações, usuários..."
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md leading-5 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
              />
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <button className="p-2 text-gray-400 hover:text-gray-500 dark:hover:text-gray-300 relative">
            <Bell className="h-6 w-6" />
            <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-gray-900"></span>
          </button>
          <Link
            href="/dashboard/profile"
            className="flex items-center space-x-3 px-3 py-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <div className="flex items-center justify-center w-8 h-8 bg-gray-900 dark:bg-white rounded-full">
              <User className="h-5 w-5 text-white dark:text-gray-900" />
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {userName || 'Usuário'}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {userEmail || ''}
              </p>
            </div>
          </Link>
        </div>
      </div>
    </header>
  )
}

