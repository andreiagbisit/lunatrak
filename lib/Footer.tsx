export default function Footer() {
  
    const currentYear = new Date().getFullYear()
  
    return (
        <footer className='border-t border-zinc-800 py-6'>
            <div className='container mx-auto px-6 text-center'>
                <div className='flex flex-col sm:flex-row items-center justify-center gap-4 text-neutral-400 text-sm'>
                    <span>
                        &copy; {currentYear} <span className='text-teal-500 font-semibold'>Lunatrak</span>. All rights reserved.
                    </span>
                </div>
            </div>
        </footer>
    )
}
