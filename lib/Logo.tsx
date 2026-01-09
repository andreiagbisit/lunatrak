import { MoonStar } from 'lucide-react'
import Link from 'next/link'

export default function Logo() {
  return (
    <Link href='/' className='flex items-center gap-1 z-50'>
        <MoonStar size={35} className='text-teal-700' />
        
        <span className='text-neutral-300 text-2xl font-semibold'>
            Lunatrak
        </span>
    </Link>
  )
}
