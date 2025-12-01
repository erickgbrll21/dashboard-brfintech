import { NextRequest, NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { getUserFromToken } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('auth-token')?.value

    if (!token) {
      return NextResponse.json(
        { error: 'Não autenticado' },
        { status: 401 }
      )
    }

    const user = await getUserFromToken(token)

    if (!user || user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Acesso negado' },
        { status: 403 }
      )
    }

    const { isActive } = await request.json()
    const userId = params.id

    // Não permitir desativar a si mesmo
    if (userId === user.id && !isActive) {
      return NextResponse.json(
        { error: 'Você não pode desativar sua própria conta' },
        { status: 400 }
      )
    }

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: { isActive },
      select: {
        id: true,
        name: true,
        email: true,
        isActive: true,
      },
    })

    // Log de atividade
    await prisma.activityLog.create({
      data: {
        userId: user.id,
        action: isActive ? 'ACTIVATE_USER' : 'DEACTIVATE_USER',
        details: `Usuário ${isActive ? 'ativado' : 'desativado'}: ${updatedUser.email}`,
        ipAddress: request.headers.get('x-forwarded-for') || 'unknown',
      },
    })

    return NextResponse.json({
      success: true,
      user: updatedUser,
    })
  } catch (error) {
    console.error('Toggle user status error:', error)
    return NextResponse.json(
      { error: 'Erro ao alterar status do usuário' },
      { status: 500 }
    )
  }
}

