import AboutSection from '@/components/homepage/AboutSection'
import ContactSection from '@/components/homepage/ContactSection'
import FaqSection from '@/components/homepage/FaqSection'
import Footer from '../../lib/Footer'
import HeroSection from '@/components/homepage/HeroSection'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Rest Well, Live Fully | Lunatrak'
}

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <FaqSection />
      <ContactSection />
      <Footer />
    </>
  )
}
