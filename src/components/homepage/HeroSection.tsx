'use client'

import Link from 'next/link'
import Navbar from './Navbar'
import { motion } from 'motion/react'

export default function HeroSection() {
  const parentDiv = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: {  delayChildren: 0.3, staggerChildren: 0.5 } }
  }

  const fadeY1 = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } }
  }

  const fadeY2 = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7 } }
  }

  const fadeScale1 = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } }
  }

  const fadeScale2 = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } }
  }

  const fadeScale3 = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } }
  }
  
  return (
    <section id='home' 
             className='min-h-screen bg-center bg-cover bg-no-repeat relative'
             
             style={{ 
              backgroundImage: "linear-gradient(to bottom right, rgba(24,24,27,0.9), rgba(15,118,110,0.45)), url('/images/hero-bg.jpg')" 
             }}
    >
      <Navbar />

      <motion.div initial='hidden'
                  whileInView='visible'
                  viewport={{ once: true, amount: 0.2 }}
                  variants={parentDiv}>
                    
        {/* hero content */}
        <div className='relative z-10 flex items-center justify-center min-h-[calc(100vh-4.5rem)] pt-18'>

          <div className='text-center text-white px-6 max-w-4xl'>
            <motion.h1 className='text-5xl sm:text-6xl md:text-7xl font-bold mb-6' variants={fadeY1}>
              Rest Well, <span className='text-teal-500'>Live Fully</span>
            </motion.h1>

            <motion.p className='text-xl sm:text-2xl text-neutral-200 mb-8 max-w-2xl mx-auto' variants={fadeY2}>
              Track your sleep duration, log sleep quality, and uncover patterns that help you build healthier sleep habits over time.
            </motion.p>

            <div className='flex flex-col sm:flex-row gap-4 justify-center'>
              <motion.div variants={fadeScale1}>
                <Link href='/dashboard' 
                      className='bg-teal-600 border-2 border-teal-600 text-white px-8 py-3 rounded-full font-semibold text-lg cursor-pointer
                                hover:border-teal-700 hover:bg-teal-700 transition-colors'>
                  Get Started
                </Link>
              </motion.div>

              <motion.div variants={fadeScale2}>
                <Link href='#about' 
                      className='border-2 border-white px-8 py-3 rounded-full font-semibold text-lg cursor-pointer
                                hover:bg-white hover:text-zinc-900 transition-colors'>
                Learn More
                </Link>
              </motion.div>
            </div>
          </div>
        </div>

        {/* bouncing mouse icon */}
        <motion.div className='absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10' variants={fadeScale3}>
          <div className='animate-bounce'>
            <div className='w-6 h-10 border-2 border-white rounded-full flex justify-center'>
              <div className='w-1 h-3 bg-white rounded-full mt-2'></div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
