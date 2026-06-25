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
    <main className="relative overflow-hidden pt-24">
      <Navigation activeSection={activeSection} />
      
      <section id="hero" className="section-shell">
        <Hero />
      </section>

      <section id="patina" className="section-shell section-padding">
        <PatinaLab />
      </section>

      <section
        id="care"
        className="section-shell section-padding border-y border-white/6 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.015))]"
      >
        <ClimateCare />
      </section>

      <section id="leather" className="section-shell section-padding">
        <LeatherDNA />
      </section>

      <section
        id="dashboard"
        className="section-shell section-padding border-y border-white/6 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.015))]"
      >
        <BusinessDashboard />
      </section>

      {/* Footer */}
      <footer className="border-t border-white/8 py-14">
        <div className="container mx-auto px-6">
          <div className="premium-panel mx-auto max-w-4xl rounded-[2rem] px-8 py-10 text-center">
            <div className="mb-4 font-display text-3xl text-patina-ivory">One8 Patina Lab</div>
            <p className="mx-auto mb-6 max-w-2xl text-sm uppercase tracking-[0.18em] text-patina-gold/75">
              The world&apos;s first leather aging and lifecycle intelligence platform
            </p>
            <p className="mx-auto max-w-2xl text-base leading-8 text-patina-cream/55">
              A premium digital experience designed to make craftsmanship, aftercare, and long-term ownership feel more valuable from the very first visit.
            </p>
            <p className="mt-8 text-xs uppercase tracking-[0.14em] text-patina-cream/35">
            Created for One8 Select • Proprietary Technology • {new Date().getFullYear()}
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}
