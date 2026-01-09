import DashboardComponent from '@/components/dashboard/DashboardComponent'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Dashboard | Lunatrak'
}

export default function DashboardPage() {
  return <DashboardComponent />
}
