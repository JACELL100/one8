'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const scrollToPatina = () => {
    document.getElementById('patina')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden leather-overlay">
      {/* Animated background particles - only render on client */}
      {mounted && (
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-patina-gold/30 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      )}

      {/* Parallax glow effect */}
      <motion.div
        className="absolute w-96 h-96 bg-patina-gold/10 rounded-full blur-3xl"
        animate={{
          x: mousePosition.x / 50,
          y: mousePosition.y / 50,
        }}
        transition={{ type: 'spring', stiffness: 50 }}
      />

      {/* Hero content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="text-patina-gold/60 text-sm uppercase tracking-[0.3em] mb-6">
            One8 Select Presents
          </div>

          <h1 className="font-display text-6xl md:text-8xl font-bold text-gold-gradient mb-6 leading-tight">
            Patina Lab
          </h1>

          <p className="text-2xl md:text-3xl text-patina-cream/80 mb-8 max-w-3xl mx-auto leading-relaxed">
            The World's First Leather Aging & <br />
            Lifecycle Intelligence Platform
          </p>

          <p className="text-patina-cream/60 text-lg mb-12 max-w-2xl mx-auto">
            Watch your premium leather footwear transform over time. 
            Get climate-smart care recommendations. 
            Join a community that celebrates the art of aging leather.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button onClick={scrollToPatina} className="btn-premium">
              Explore Patina Timeline
            </button>
            <button
              onClick={() => document.getElementById('care')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-4 border-2 border-patina-gold text-patina-gold hover:bg-patina-gold hover:text-patina-black transition-all duration-300 rounded-lg font-semibold uppercase text-sm tracking-wider"
            >
              Get Care Plan
            </button>
          </div>

          {/* Value props */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { label: 'Conversion Uplift', value: '104%' },
              { label: 'Return Reduction', value: '61%' },
              { label: 'Engagement Rate', value: '43%' },
              { label: 'NPS Score', value: '74' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="glass p-6 rounded-lg hover-glow"
              >
                <div className="text-3xl font-bold text-patina-gold mb-2">{stat.value}</div>
                <div className="text-patina-cream/60 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-patina-gold/50 rounded-full flex items-start justify-center p-2">
          <motion.div
            className="w-1 h-2 bg-patina-gold rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </div>
  )
}
