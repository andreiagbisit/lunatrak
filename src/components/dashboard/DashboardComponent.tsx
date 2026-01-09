'use client'

import { User } from 'lucide-react'
import { useUserSession } from '../../../custom-hooks/useSession'
import Header from './Header'
import AddSleepRecord from './AddSleepRecord'
import { Activity, useState } from 'react'
import Image from 'next/image'
import SleepHistory from './SleepHistory'
import DashboardLoadingScreen from './DashboardLoadingScreen'
import Footer from '../../../lib/Footer'

export default function DashboardComponent() {
  
    const { loading, session } = useUserSession()
    const userId = session?.user.id
    const userDetails = session?.user.user_metadata
    const [showAddForm, setShowAddForm] = useState(false)

    if(loading) return <DashboardLoadingScreen />
  
    if(session) {
        return (
            <>
                <div className='min-h-screen bg-zinc-900 text-white'>
                    {/* header */}
                    <Header setShowAddForm={setShowAddForm} />

                    <div className='container mx-auto px-6 py-8'>
                        <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
                            
                            {/* left column */}
                            <div className='space-y-8 lg:col-span-1'>
                                
                                {/* user profile card */}
                                <div className='bg-zinc-800 rounded-2xl p-6 border border-zinc-700'>
                                    <div className='flex items-center gap-4 -mb-1'>
                                        <div className='w-16 h-16 bg-teal-600 rounded-full grid place-items-center relative'>
                                            {userDetails?.avatar_url ? (
                                                <Image src={userDetails.avatar_url} alt='profile-pic' className='rounded-full' fill />
                                            ) : (
                                                <User size={34} />
                                            )}
                                        </div>

                                        <div>
                                            <h2 className='text-xl font-semibold text-white'>
                                                {userDetails?.full_name}
                                            </h2>

                                            <p className='text-neutral-400 text-sm'>
                                                {userDetails?.email}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* add sleep record form */}
                                <Activity mode={showAddForm ? 'visible' : 'hidden'}>
                                    <AddSleepRecord userId={userId} 
                                                    onCancel={() => setShowAddForm(false)} />
                                </Activity>
                            </div>

                            {/* right column */}
                            <div className='space-y-8 lg:col-span-2'>
                                {/* sleep history table */}
                                <SleepHistory userId={userId} />
                            </div>
                        </div>
                    </div>
                </div>
                
                <Footer />
            </>
        )
    }
}
