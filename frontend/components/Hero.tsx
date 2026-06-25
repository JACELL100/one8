'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [mounted, setMounted] = useState(false)
  const stats = [
    { label: 'Conversion uplift', value: '104%', note: 'Higher purchase confidence' },
    { label: 'Return reduction', value: '61%', note: 'Better expectation setting' },
    { label: 'Engagement rate', value: '43%', note: 'Users stay to explore' },
    { label: 'NPS score', value: '74', note: 'Premium post-purchase recall' },
  ]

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
    <div className="relative flex min-h-screen items-center overflow-hidden leather-overlay pt-16">
      {/* Animated background particles - only render on client */}
      {mounted && (
        <div className="absolute inset-0">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute h-1 w-1 rounded-full bg-patina-gold/20"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -24, 0],
                opacity: [0.15, 0.35, 0.15],
              }}
              transition={{
                duration: 4 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>
      )}

      {/* Parallax glow effect */}
      <motion.div
        className="absolute h-[28rem] w-[28rem] rounded-full bg-patina-gold/8 blur-3xl"
        animate={{
          x: mousePosition.x / 50,
          y: mousePosition.y / 50,
        }}
        transition={{ type: 'spring', stiffness: 50 }}
      />

      {/* Hero content */}
      <div className="relative z-10 container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="grid items-end gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
            <div className="max-w-4xl">
              <div className="eyebrow mb-6">One8 Select presents</div>

              <h1 className="font-display text-6xl font-semibold leading-none text-patina-ivory md:text-8xl">
                Patina,
                <span className="block text-gold-gradient">elevated to insight.</span>
              </h1>

              <p className="mt-6 max-w-3xl text-xl leading-relaxed text-patina-cream/78 md:text-2xl">
                A premium leather intelligence experience that turns aging, care, and ownership
                into something measurable, personal, and aspirational.
              </p>

              <p className="mt-6 max-w-2xl text-base leading-8 text-patina-cream/58 md:text-lg">
                Explore how fine leather matures over time, generate climate-aware care guidance,
                and frame craftsmanship as a long-term asset instead of a one-time purchase.
              </p>

              <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row">
                <button onClick={scrollToPatina} className="btn-premium">
                  Explore patina timeline
                </button>
                <button
                  onClick={() => document.getElementById('care')?.scrollIntoView({ behavior: 'smooth' })}
                  className="btn-secondary"
                >
                  Generate care plan
                </button>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15, duration: 0.8 }}
              className="premium-panel rounded-[2rem] p-6 md:p-8"
            >
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <div className="text-sm uppercase tracking-[0.18em] text-patina-cream/45">
                    Signature brief
                  </div>
                  <div className="mt-2 font-display text-3xl text-patina-ivory">
                    Lifecycle Intelligence
                  </div>
                </div>
                <div className="rounded-full border border-patina-gold/20 bg-patina-gold/10 px-3 py-1 text-xs uppercase tracking-[0.18em] text-patina-gold-soft">
                  Premium
                </div>
              </div>

              <div className="space-y-4">
                {[
                  'Visualizes how premium leather gains character over time',
                  'Turns care guidance into a personalized climate-specific ritual',
                  'Supports premium pricing with education, story, and measurable lift',
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 rounded-2xl border border-white/8 bg-white/[0.02] px-4 py-4"
                  >
                    <span className="mt-1 h-2.5 w-2.5 rounded-full bg-patina-gold" />
                    <p className="text-sm leading-7 text-patina-cream/68">{item}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-[1.5rem] border border-white/8 bg-patina-black/45 p-5">
                <div className="text-xs uppercase tracking-[0.18em] text-patina-cream/45">
                  Positioning line
                </div>
                <p className="mt-3 text-lg leading-8 text-patina-cream/76">
                  The world&apos;s first leather aging and lifecycle intelligence platform.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Value props */}
          <div className="mt-16 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="premium-card hover-glow rounded-[1.5rem] p-6 text-left"
              >
                <div className="mb-5 flex items-start justify-between">
                  <div className="text-sm uppercase tracking-[0.18em] text-patina-cream/40">
                    {stat.label}
                  </div>
                  <div className="h-px w-12 bg-patina-gold/30" />
                </div>
                <div className="text-4xl font-semibold text-patina-ivory">{stat.value}</div>
                <div className="mt-2 text-sm leading-6 text-patina-cream/56">{stat.note}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex h-11 w-7 items-start justify-center rounded-full border border-patina-gold/35 p-2">
          <motion.div
            className="h-2.5 w-1 rounded-full bg-patina-gold"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </div>
  )
}
