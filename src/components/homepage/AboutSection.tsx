'use client'

import { motion } from 'motion/react'

const features = [
    {
        icon: '🔎',
        title: 'Quick Sleep Tracking',
        description: 'Log your nightly sleep with date, duration, and quality—all from one simple form.'
    },
    {
        icon: '📊',
        title: 'Personal Sleep Stats',
        description: "Track your average sleep time, best night's rest, and total entries in real time."
    },
    {
        icon: '🗃️',
        title: 'Sleep Records',
        description: 'Access your complete sleep history to better understand your rest habits.'
    },
    {
        icon: '📈',
        title: 'Visual Sleep Trends',
        description: 'Monitor changes in your sleep duration through an intuitive bar chart with clear sleep categories.'
    }
]

export default function AboutSection() {
  
    const parentDiv = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: {  delayChildren: 0.3, staggerChildren: 0.5 } }
    }

    const fadeYup1 = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.7 } }
    }

    const fadeYup2 = {
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.7 } }
    }

    const fadeScale = {
        hidden: { opacity: 0, scale: 0.9 },
        visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } }
    }

    const fadeYdown = {
        hidden: { opacity: 0, y: -50 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.7 } }
    }
    
    return (
        <section id='about-us' className='py-20'>
            <motion.div className='container mx-auto px-6'
                        initial='hidden'
                        whileInView='visible'
                        viewport={{ once: true, amount: 0.2 }}
                        variants={parentDiv}>

                {/* header */}
                <div className='text-center mb-16'>
                    <motion.h2 className='text-4xl md:text-5xl font-bold text-white mb-6' variants={fadeYup1}>
                        Why <span className='text-teal-500'>Lunatrak?</span>
                    </motion.h2>

                    <motion.p className='text-md text-neutral-300 max-w-3xl mx-auto' variants={fadeYup2}>
                        Sleep affects everything—from mood and focus to energy and health. Lunatrak 
                        helps you understand your sleep so you can feel better, think clearer, and 
                        wake up ready for the day.
                    </motion.p>
                </div>

                {/* features */}
                <div className='grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16'>
                    {features.map((feature, index) => {
                        return (
                            <motion.div key={index} 
                                        className='bg-zinc-800 rounded-xl p-6 hover:bg-zinc-700 transition-colors' 
                                        variants={fadeScale}>
                                
                                <div className='text-3xl mb-4'>
                                    {feature.icon}
                                </div>

                                <h3 className='text-xl font-semibold text-white mb-3'>
                                    {feature.title}
                                </h3>

                                <p className='text-neutral-400'>
                                    {feature.description}
                                </p>
                            </motion.div>
                        )
                    })}
                </div>

                {/* mission statement */}
                <motion.div className='bg-linear-to-r from-zinc-800 to-cyan-900/30 rounded-2xl p-8 md:p-12 text-center' 
                            variants={fadeYdown}>
                    
                    <h3 className='text-2xl md:text-3xl font-bold text-white mb-6'>
                        Helping You Sleep Better
                    </h3>

                    <p className='text-neutral-300 text-lg mx-auto max-w-4xl'>
                        We believe better sleep leads to a better life. Our goal is to support you with tools and insights 
                        that make improving your sleep feel simple, achievable, and sustainable. Lunatrak is designed to 
                        help you build awareness around your sleep patterns, stay consistent with healthier habits, and 
                        feel more in control of your well-being—one night at a time.
                    </p>
                </motion.div>
            </motion.div>
        </section>
    )
}
