'use client'

import { motion } from 'motion/react'

const faqs = [
  {
    question: 'How does Lunatrak track my sleep?',
    answer: 'Lunatrak uses manual sleep logging. You record your sleep duration, date, and sleep quality, allowing you to track patterns and trends over time.'
  },
  {
    question: 'Do I need any devices or wearables?',
    answer: 'No devices are required. Lunatrak works entirely through manual input, making it simple and accessible without extra hardware.'
  },
  {
    question: 'What sleep information can I see?',
    answer: 'You can view your average sleep duration, best sleep session, total records, sleep history, and visual trends over time.'
  },
  {
    question: 'How is sleep quality measured?',
    answer: 'Sleep quality is based on your personal assessment, such as Terrible, Good, or Excellent, giving you full control over how your sleep feels to you.'
  },
  {
    question: 'Is my sleep data private?',
    answer: 'Yes. Your data is securely stored and only accessible to you. Lunatrak does not share your sleep records with third parties.'
  },
  {
    question: 'Can I delete my sleep records?',
    answer: 'Yes. You can delete your sleep entries at any time from your sleep history section, giving you full control to remove incorrect or unwanted records whenever needed.'
  }
]

export default function FaqSection() {
  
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

  const fadeScale = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } }
  }

  return (
    <section id='faqs'>
      <motion.div className='container mx-auto px-4 max-w-4xl'
                  initial='hidden'
                  whileInView='visible'
                  viewport={{ once: true, amount: 0.2 }}
                  variants={parentDiv}>

        <div className='text-center mb-16'>
          <motion.h2 className='text-4xl md:text-5xl font-bold text-white mb-6' variants={fadeY1}>
            Frequently Asked <span className='text-teal-500'>Questions</span>
          </motion.h2>

          <motion.p className='text-md text-neutral-300 max-w-3xl mx-auto' variants={fadeY2}>
            Find clear answers to common questions about Lunatrak and how it supports healthier sleep habits.
          </motion.p>
        </div>

        {/* FAQ grid */}
        <div className='space-y-6'>
          {faqs.map((faq, index) => {
            return (
              <motion.div key={index} 
                          className='bg-zinc-800 rounded-xl p-6 hover:bg-zinc-700 transition-colors border border-zinc-700' 
                          variants={fadeScale}>
                
                <h3 className='text-xl font-semibold text-white mb-3 flex-items-center'>
                  <span className='text-teal-500 mr-3 shrink-0'>Q:</span>
                  {faq.question}
                </h3>

                <p className='text-neutral-400 ml-8'>
                  <span className='text-teal-500 mr-2 font-semibold'>A:</span>
                  {faq.answer}
                </p>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}
