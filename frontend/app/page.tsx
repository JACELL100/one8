'use client'

import { useEffect, useState } from 'react'
import Hero from '@/components/Hero'
import PatinaLab from '@/components/PatinaLab'
import ClimateCare from '@/components/ClimateCare'
import LeatherDNA from '@/components/LeatherDNA'
import BusinessDashboard from '@/components/BusinessDashboard'
import Navigation from '@/components/Navigation'

export default function Home() {
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'patina', 'care', 'leather', 'dashboard']
      const scrollPosition = window.scrollY + 200

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <main className="relative pt-20">
      <Navigation activeSection={activeSection} />
      
      <section id="hero">
        <Hero />
      </section>

      <section id="patina" className="section-padding">
        <PatinaLab />
      </section>

      <section id="care" className="section-padding bg-patina-charcoal">
        <ClimateCare />
      </section>

      <section id="leather" className="section-padding">
        <LeatherDNA />
      </section>

      <section id="dashboard" className="section-padding bg-patina-charcoal">
        <BusinessDashboard />
      </section>

      {/* Footer */}
      <footer className="border-t border-patina-grey py-12">
        <div className="container mx-auto px-6 text-center">
          <div className="text-patina-gold font-display text-2xl mb-4">One8 Patina Lab</div>
          <p className="text-patina-cream/60 text-sm mb-6">
            The World's First Leather Aging & Lifecycle Intelligence Platform
          </p>
          <p className="text-patina-cream/40 text-xs">
            Created for One8 Select • Proprietary Technology • {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </main>
  )
}
