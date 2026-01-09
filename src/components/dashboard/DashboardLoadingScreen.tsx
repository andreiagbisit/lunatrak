import { Moon } from 'lucide-react'

export default function DashboardLoadingScreen() {
  
    return (
    <div className='min-h-screen bg-zinc-900 text-white flex flex-col items-center justify-center'>
        
        <div className='relative mb-16'>
            <div className='w-32 h-32 rounded-full border border-teal-500/40 animate-ping'></div>
            <div className='absolute inset-0 w-32 h-32 rounded-full bg-teal-600/20 animate-pulse'></div>
            
            <Moon size={40} className='absolute inset-0 m-auto' />
        </div>

        <h2 className='text-2xl font-medium mb-3'>
            Preparing Data
        </h2>

        <p className='text-neutral-400 mb-3'>
            Fetching sleep records...
        </p>

        <div className='w-64 h-2 bg-zinc-700 rounded-full overflow-hidden'>
            <div className='h-full bg-linear-to-r from-teal-500 to-cyan-500 rounded-full animate-progress'></div>
        </div>
    </div>
    )
}
