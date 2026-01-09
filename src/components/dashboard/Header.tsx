import Logo from '../../../lib/Logo'
import LogoutButton from './LogoutButton'

interface HeaderProps {
  setShowAddForm: (show:boolean) => void
}

export default function Header({setShowAddForm}:HeaderProps) {
  return (
    <header className='bg-zinc-800 border-b border-zinc-700 px-6 py-4'>
        <div className='flex items-center justify-between'>
            <Logo />

            <div className='flex gap-3 items-center'>
                <LogoutButton />

                <button onClick={() => setShowAddForm(true)} 
                        className='bg-teal-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 cursor-pointer font-semibold
                                hover:bg-teal-800 transition-colors'>
                    Add Sleep Record
                </button>
            </div>
        </div>
    </header>
  )
}
