export type UserRole = 'ADMIN' | 'USER'
export type TransactionStatus = 'PENDING' | 'APPROVED' | 'DENIED' | 'CANCELLED'
export type PaymentMethod = 'CREDIT_CARD' | 'DEBIT_CARD' | 'PIX' | 'BANK_SLIP' | 'WALLET'
export type CardBrand = 'VISA' | 'MASTERCARD' | 'ELO' | 'AMEX' | 'HIPERCARD' | 'OTHER'

export interface User {
  id: string
  name: string
  email: string
  phone?: string
  role: UserRole
  isActive: boolean
  lastActivity?: Date
  createdAt: Date
  updatedAt: Date
}

export interface Transaction {
  id: string
  transactionCode: string
  amount: number
  status: TransactionStatus
  paymentMethod: PaymentMethod
  cardBrand?: CardBrand
  userId?: string
  createdAt: Date
  updatedAt: Date
}

export interface DashboardStats {
  totalSalesToday: number
  totalSalesWeek: number
  totalSalesMonth: number
  averageTicket: number
  totalTransactions: number
  salesByPaymentMethod: {
    method: PaymentMethod
    total: number
  }[]
}

