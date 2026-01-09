'use client'

import { CircleAlert, Eye, EyeOff, Lock, Mail, User } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Activity, useState } from 'react'
import { supabase } from '../../../lib/supabase'
import { useRouter } from 'next/navigation'
import { useRedirectIfAuth } from '../../../custom-hooks/useRedirectIfAuth'
import { useGoogleSignIn } from '../../../custom-hooks/useGoogleOAuth'
import Logo from '../../../lib/Logo'

export default function SignupComponent() {
  
    const router = useRouter()
    const {signInWithGoogle} = useGoogleSignIn()
    const {loading} = useRedirectIfAuth()
    const [messages, setMessages] = useState<string[]>([])
    const [showPassword, setShowPassword] = useState(false)
    const currentYear = new Date().getFullYear()
    
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        password: ''
    })

    const handleChange = (e:React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        const errors: string[] = []

        if (!formData.fullName.trim()) {
            errors.push('Please enter your full name.')
        }

        if (!formData.email.trim()) {
            errors.push('Please enter your email address.')
        } else {
            const emailRegex = /^[^\s@]+@[^\s@]+\.com$/
            
            if (!emailRegex.test(formData.email)) {
                errors.push('Please enter a valid email address (e.g.: name@email.com).')
            }
        }

        if (!formData.password) {
            errors.push('Please enter a password.')
        }

        // sign up validation + tell Supabase to validate password
        if (formData.password) {
            const { error } = await supabase.auth.signUp({
                email: formData.email,
                password: formData.password,
                options: {
                    data: {
                        full_name: formData.fullName,
                    }
                }
            })

            if (error) {
                if (error.message.toLowerCase().includes('password')) {
                    errors.push(
                        'Password should be at least 8 characters long and must include uppercase and lowercase letters, digits, and special characters.'
                    )
                }

                if (error.message.toLowerCase().includes('email')) {
                    errors.push(error.message);
                }

                if (
                    !error.message.toLowerCase().includes('password') &&
                    !error.message.toLowerCase().includes('email')
                ) {
                    errors.push('Something went wrong. Please try again.')
                }
            }
        }

        if (errors.length > 0) {
            setMessages(errors)
            return
        }

        setMessages([])
        router.replace('/dashboard')
    }

    if(loading) return null

    return (
        <div className='h-screen flex items-center justify-center px-4 py-8'>
            <div className='max-w-md w-full'>
                {/* header */}

                <div className='flex justify-center mb-6'>
                    <Logo />
                </div>

                <div className='text-center mb-8'>
                    <h1 className='text-2xl font-bold text-white mb-2'>
                        Create Account
                    </h1>

                    <p className='text-neutral-400'>
                        Sign up to log your sleep and track your nightly habits.
                    </p>
                </div>

                {/* sign in card */}
                <div className='rounded-2xl border border-zinc-700 p-8'>
                    <button onClick={signInWithGoogle} 
                            className='w-full bg-neutral-100 text-neutral-900 py-3 px-4 rounded-lg flex items-center justify-center gap-1 mb-3 cursor-pointer
                                      hover:bg-neutral-300 transition-colors'>

                        <Image src='/images/google.png' alt='google-icon' width={50} height={50} className='w-6 h-6 mr-1.5' />
                        Continue with <span className='font-semibold'>Google</span>
                    </button>

                    {/* divider */}
                    <div className='relative mb-6 mt-4'>
                        <div className='absolute inset-0 flex items-center'>
                            <div className='w-full border-t border-zinc-600'></div>
                        </div>

                        <div className='relative flex justify-center text-sm'>
                            <span className='px-2 bg-zinc-800 text-neutral-400 rounded-sm'>
                                Or continue with email
                            </span>
                        </div>
                    </div>

                    {/* login form */}
                    <form className='space-y-4' onSubmit={handleSubmit}>
                        <Activity mode={messages.length ? 'visible' : 'hidden'}>
                            <div className='space-y-3'>
                                {messages.map((msg, index) => (
                                    <p key={index} className='text-rose-500 bg-rose-900/30 border-2 border-rose-900 rounded-lg py-2 font-semibold text-center'>
                                        <CircleAlert className='inline -mt-1 mr-1' size={20} /> {msg}
                                    </p>
                                ))}
                            </div>
                        </Activity>
                        
                        <div className='my-4'>
                            <div className='relative my-4'>
                                <User className='absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-5 h-5' />
                                <input value={formData.fullName}
                                       onChange={handleChange}
                                       type='text' 
                                       id='subject'
                                       name='fullName'
                                       className='w-full bg-zinc-700 border border-zinc-600 rounded-lg pr-4 pl-10 py-3 text-white placeholder-neutral-400 
                                                 focus:outline-none focus:border-teal-500 transition-colors' 
                                       placeholder='Full Name' />
                            </div>
                        </div>

                        <div className='my-4'>
                            <div className='relative my-4'>
                                <Mail className='absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-5 h-5' />
                                <input value={formData.email}
                                       onChange={handleChange}
                                       type='text' 
                                       id='subject'
                                       name='email'
                                       className='w-full bg-zinc-700 border border-zinc-600 rounded-lg pr-4 pl-10 py-3 text-white placeholder-neutral-400 
                                                 focus:outline-none focus:border-teal-500 transition-colors' 
                                       placeholder='Email Address' />
                            </div>
                        </div>

                        <div className='my-4'>
                            <div className='relative my-4'>
                                <Lock className='absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-400 w-5 h-5' />
                                <input value={formData.password}
                                       onChange={handleChange}
                                       type={showPassword ? 'text' : 'password'}
                                       id='subject'
                                       name='password'
                                       className='w-full bg-zinc-700 border border-zinc-600 rounded-lg pr-4 pl-10 py-3 text-white placeholder-neutral-400 
                                                 focus:outline-none focus:border-teal-500 transition-colors' 
                                       placeholder='Password' />

                                <button type='button'
                                        onClick={() => setShowPassword(!showPassword)}
                                        className='absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white transition-colors'
                                        title={showPassword ? 'Hide Password' : 'Show Password'}>
                                    
                                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                </button>
                            </div>
                        </div>

                        <button className='w-full bg-teal-600 text-white font-semibold py-3 px-4 rounded-lg cursor-pointer
                                        hover:bg-teal-700 transition-colors'>
                            Sign Up
                        </button>
                    </form>

                    <div className='text-center mt-6 pt-6 border-t border-zinc-700'>
                        <p className='text-neutral-400'>
                            Already have an account? {' '}
                            <Link href='/login' 
                                  className='text-teal-500 font-semibold
                                            hover:text-teal-600 transition-colors'>
                                Log In
                            </Link>
                        </p>
                    </div>
                </div>

                <div className='flex flex-col items-center justify-center gap-4 text-neutral-400 text-sm mt-4'>
                    <span>
                        &copy; {currentYear} <span className='text-teal-500 font-semibold'>Lunatrak</span>. All rights reserved.
                    </span>
                </div>
            </div>
        </div>
  )
}
