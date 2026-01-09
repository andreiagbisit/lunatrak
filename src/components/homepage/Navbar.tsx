'use client'

import Link from 'next/link'
import Logo from '../../../lib/Logo'
import { Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useNavbarAuth } from '../../../custom-hooks/useNavbarAuth'

const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#about-us', label: 'About Us' },
    { href: '#faqs', label: 'FAQs' },
    { href: '#contact-us', label: 'Contact Us' },
]

export default function Navbar() {
  
    const [ isMenuOpen, setIsMenuOpen ] = useState(false)
    const { isAuthenticated, loading } = useNavbarAuth()

    if (loading) return null

    const actionHref = isAuthenticated ? '/dashboard' : '/login'
    const actionLabel = isAuthenticated ? 'View Dashboard' : 'Log In'
  
    return (
        <nav className='px-6 sm:px-20 h-18 flex items-center justify-between z-20 relative'>
            {/* logo */}
            <Logo />

            {/* desktop menu */}
            <ul className='hidden lg:flex opacity-90 bg-[#18181b] gap-10 p-3 px-8 text-neutral-300 rounded-full'>
                {navLinks.map((link) => {
                    return (
                        <li key={link.href}>
                            <Link className='font-semibold hover:text-teal-500 transition' href={link.href}>
                                {link.label}
                            </Link>
                        </li>
                    )
                })}
            </ul>

            <button onClick={() => setIsMenuOpen(!isMenuOpen)} 
                    className='lg:hidden z-50 text-neutral-300 cursor-pointer'>
                
                { isMenuOpen ? <X size={28} /> : <Menu size={28} /> }
            </button>

            {/* sign in button (desktop) */}
            <Link href={actionHref}
                  className='hidden lg:block bg-teal-700 px-6 py-2 rounded-full font-semibold text-white cursor-pointer
                            hover:bg-teal-600 transition-colors'>

                {actionLabel}
            </Link>

            {/* mobile menu */}
            <ul className={`lg:hidden fixed top-0 left-0 w-full h-screen bg-zinc-900 flex flex-col items-center justify-center gap-8 text-neutral-300 z-40
                          ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>

                {navLinks.map((link) => {
                    return (
                        <li key={link.href}>
                            <Link className='text-2xl font-semibold hover:text-teal-500 transition-colors' href={link.href}>
                                {link.label}
                            </Link>
                        </li>
                    )
                })}

                {/* sign in button (mobile) */}
                <Link href={actionHref} 
                      className='lg:hidden block bg-teal-700 px-6 py-2 rounded-full font-semibold text-white
                                hover:bg-teal-600 transition-colors'>

                    {actionLabel}
                </Link>
            </ul>
        </nav>
    )
}
