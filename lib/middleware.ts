import { NextRequest, NextResponse } from 'next/server'
import { getUserFromToken } from './auth'

export async function requireAuth(request: NextRequest) {
  const token = request.cookies.get('auth-token')?.value

  if (!token) {
    return null
  }

  const user = await getUserFromToken(token)
  return user
}

export async function requireAdmin(request: NextRequest) {
  const user = await requireAuth(request)

  if (!user) {
    return null
  }

  if (user.role !== 'ADMIN') {
    return null
  }

  return user
}

