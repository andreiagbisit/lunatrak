import LoginComponent from '@/components/auth/LoginComponent'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Log In | Lunatrak'
}

export default function LoginPage() {
  return <LoginComponent />
}
