import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { getUserFromToken } from '@/lib/auth'

export default async function Home() {
  const cookieStore = await cookies()
  const token = cookieStore.get('auth-token')?.value

  if (token) {
    const user = await getUserFromToken(token)
    if (user) {
      redirect('/dashboard')
    }
  }

  redirect('/login')
}

