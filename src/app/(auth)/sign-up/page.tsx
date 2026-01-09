import SignupComponent from '@/components/auth/SignupComponent'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sign Up | Lunatrak'
}

export default function SignupPage() {
  return <SignupComponent />
}
