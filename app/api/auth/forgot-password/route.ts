import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import crypto from 'crypto'

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()

    if (!email) {
      return NextResponse.json(
        { error: 'E-mail é obrigatório' },
        { status: 400 }
      )
    }

    // Verificar se usuário existe
    const user = await prisma.user.findUnique({
      where: { email },
    })

    // Por segurança, não revelar se o e-mail existe ou não
    if (!user) {
      return NextResponse.json({
        success: true,
        message: 'Se o e-mail existir, você receberá um link de recuperação',
      })
    }

    // Gerar token de recuperação
    const token = crypto.randomBytes(32).toString('hex')
    const expiresAt = new Date()
    expiresAt.setHours(expiresAt.getHours() + 1) // Expira em 1 hora

    // Salvar token no banco
    await prisma.passwordReset.create({
      data: {
        email,
        token,
        expiresAt,
      },
    })

    // TODO: Enviar e-mail com link de recuperação
    // Por enquanto, apenas retornamos sucesso
    // Em produção, você deve integrar com um serviço de e-mail (SendGrid, AWS SES, etc.)
    const resetLink = `${process.env.NEXTAUTH_URL || 'http://localhost:3000'}/reset-password?token=${token}`

    console.log('Reset password link:', resetLink) // Apenas para desenvolvimento

    return NextResponse.json({
      success: true,
      message: 'Se o e-mail existir, você receberá um link de recuperação',
      // Em desenvolvimento, retornamos o link. Em produção, remover isso.
      ...(process.env.NODE_ENV === 'development' && { resetLink }),
    })
  } catch (error) {
    console.error('Forgot password error:', error)
    return NextResponse.json(
      { error: 'Erro interno do servidor' },
      { status: 500 }
    )
  }
}

