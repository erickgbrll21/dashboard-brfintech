import ForgotPasswordForm from '@/components/auth/ForgotPasswordForm'
import Logo from '@/components/Logo'

export default function ForgotPasswordPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-8">
          <Logo />
        </div>
        <ForgotPasswordForm />
      </div>
    </div>
  )
}

