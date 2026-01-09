'use client'

import { Handshake, Mail, MapPin, Phone, Send } from 'lucide-react'
import { supabase } from '../../../lib/supabase'
import { motion } from 'motion/react'

const contactMethods = [
  {
    icon: <Mail size={24} />,
    title: 'Email Address',
    details: 'support@lunatrak.com',
    description: 'Send us your questions anytime.',
  },
  {
    icon: <Phone size={24} />,
    title: 'Contact No.',
    details: '(+63) 918-439-7052',
    description: 'Monday-Friday, 8AM-5PM',
  },
  {
    icon: <MapPin size={24} />,
    title: 'Address',
    details: '2nd Floor, Phoenix Bldg., Brgy. Del Pilar, San Fernando, Pampanga',
    description: 'Feel free to drop by.',
  },
  {
    icon: <Handshake size={24} />,
    title: 'Support Availability',
    details: '24/7',
    description: 'We monitor requests daily.',
  },
]

export default function ContactSection() {
  
    const handleSubmit = async (e:React.FormEvent) => {
        e.preventDefault()

        try {
            const form = e.currentTarget as HTMLFormElement
            const formData = new FormData(form)

            const contactData = {
                full_name: formData.get('full_name') as string,
                email_address: formData.get('email_address') as string,
                subject: formData.get('subject') as string,
                message: formData.get('message') as string
            }

            alert('Message successfully submitted.')

            // console.log(contactData)

            const {error} = await supabase.from('contact_form_submissions').insert([
                {
                    full_name: contactData.full_name,
                    email_address: contactData.email_address,
                    subject: contactData.subject,
                    message: contactData.message
                }
            ])

            if(error) {
                throw error
            }

            form.reset()
        } catch (error) {
            console.error('Error submitting message:', error)
        }
    }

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

    const fadeXleft1 = {
        hidden: { opacity: 0, x: -50 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.7 } }
    }

    const fadeScale = {
        hidden: { opacity: 0, scale: 0.9 },
        visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } }
    }
    
    const fadeXleft2 = {
        hidden: { opacity: 0, x: -50 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.7 } }
    }

    const fadeXright = {
        hidden: { opacity: 0, x: 50 },
        visible: { opacity: 1, x: 0, transition: { duration: 0.7 } }
    }
    
    return (
        <section id='contact-us' className='py-20'>
            <motion.div className='container mx-auto px-6'
                        initial='hidden'
                        whileInView='visible'
                        viewport={{ once: true, amount: 0.2 }}
                        variants={parentDiv}>
                
                {/* header */}
                <div className='text-center mb-16'>
                    <motion.h2 className='text-4xl md:text-5xl font-bold text-white mb-6' variants={fadeY1}>
                        Let's <span className='text-teal-500'>Connect</span>
                    </motion.h2>

                    <motion.p className='text-md text-neutral-300 max-w-3xl mx-auto' variants={fadeY2}>
                        Whether you have a question, need help, or just want to share feedback, we're here for you.
                    </motion.p>
                </div>

                <div className='grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto'>
                    {/* contact information */}
                    <div>
                        <motion.h3 className='text-2xl font-bold text-white mb-8' variants={fadeXleft1}>
                            Contact Information
                        </motion.h3>

                        {/* contact methods */}
                        <div className='grid sm:grid-cols-2 gap-6 mb-8'>
                            {contactMethods.map((method, index) => {
                                return (
                                    <motion.div key={index} 
                                                className='bg-zinc-800 rounded-xl p-6 h-55 hover:bg-zinc-700 transition-colors' 
                                                variants={fadeScale}>

                                        <div className='text-teal-500 mb-4'>
                                            {method.icon}
                                        </div>

                                        <h4 className='text-white font-semibold mb-2'>
                                            {method.title}
                                        </h4>

                                        <p className='font-medium text-teal-400 mb-1'>
                                            {method.details}
                                        </p>

                                        <p className='text-neutral-400 text-sm'>
                                            {method.description}
                                        </p>
                                    </motion.div>
                                )
                            })}
                        </div>

                        <motion.div className='bg-linear-to-r from-zinc-800 to-cyan-900/30 rounded-xl p-6' 
                                    variants={fadeXleft2}>
                            
                            <h4 className='text-white font-semibold mb-3'>
                                Built for Better Sleep
                            </h4>

                            <ul className='text-neutral-300 space-y-2 list-disc pl-5'>
                                <li>Reliable support</li>
                                <li>Clear and helpful answers</li>
                                <li>User-first mindset</li>
                                <li>Designed for everyday users</li>
                            </ul>
                        </motion.div>
                    </div>

                    {/* contact form */}
                    <motion.div className='bg-zinc-800 rounded-2xl p-8' 
                                variants={fadeXright}>
                                    
                        <h3 className='text-2xl font-bold text-white mb-6'>
                            Send Us a Message
                        </h3>

                        <form className='space-y-6' onSubmit={handleSubmit}>
                            <div className='grid sm:grid-cols-2 gap-6'>
                                <div>
                                    <label htmlFor='name' className='text-neutral-300 block mb-2'>
                                        Full Name
                                    </label>

                                    <input type='text' 
                                           id='full_name'
                                           name='full_name'
                                           className='w-full bg-zinc-700 border border-zinc-600 rounded-lg px-4 py-3 text-white placeholder-neutral-400 
                                                     focus:outline-none focus:border-teal-500 transition-colors' 
                                           placeholder='Your full name'
                                           required />
                                </div>

                                <div>
                                    <label htmlFor='email' className='text-neutral-300 block mb-2'>
                                        Email
                                    </label>

                                    <input type='email' 
                                           id='email_address'
                                           name='email_address'
                                           className='w-full bg-zinc-700 border border-zinc-600 rounded-lg px-4 py-3 text-white placeholder-neutral-400 
                                                     focus:outline-none focus:border-teal-500 transition-colors' 
                                           placeholder='Your email address'
                                           required />
                                </div>
                            </div>

                            <div>
                                <label htmlFor='subject' className='text-neutral-300 block mb-2'>
                                    Subject
                                </label>

                                <input type='text' 
                                       id='subject'
                                       name='subject'
                                       className='w-full bg-zinc-700 border border-zinc-600 rounded-lg px-4 py-3 text-white placeholder-neutral-400 
                                                 focus:outline-none focus:border-teal-500 transition-colors' 
                                       placeholder="What's on your mind?"
                                       required />
                            </div>

                            <div>
                                <label htmlFor='message' className='text-neutral-300 block mb-2'>
                                    Message
                                </label>

                                <textarea rows={5} 
                                          id='message'
                                          name='message'
                                          className='w-full bg-zinc-700 border border-zinc-600 rounded-lg px-4 py-3 text-white placeholder-neutral-400 
                                                    focus:outline-none focus:border-teal-500 transition-colors resize-none' 
                                          placeholder='Let us know what you need...'
                                          required />
                            </div>

                            <button type='submit' className='w-full bg-teal-600 text-white font-semibold py-4 rounded-lg flex items-center justify-center gap-2 cursor-pointer
                                            hover:bg-teal-700 transition-colors'>
                                <Send size={20} /> Send Message
                            </button>
                        </form>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    )
}
