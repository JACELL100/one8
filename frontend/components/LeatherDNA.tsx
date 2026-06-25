'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { getLeatherTypes } from '@/lib/api'

export default function LeatherDNA() {
  const [leatherTypes, setLeatherTypes] = useState<any[]>([])
  const [selectedLeather, setSelectedLeather] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadLeatherTypes()
  }, [])

  const loadLeatherTypes = async () => {
    try {
      const data = await getLeatherTypes()
      setLeatherTypes(data)
      if (data.length > 0) {
        setSelectedLeather(data[0])
      }
    } catch (error) {
      console.error('Error loading leather types:', error)
    } finally {
      setLoading(false)
    }
  }

  const getDurabilityColor = (score: number) => {
    if (score >= 9) return 'text-green-400'
    if (score >= 7) return 'text-yellow-400'
    return 'text-orange-400'
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty?.toLowerCase()) {
      case 'easy': return 'text-green-400'
      case 'medium': return 'text-yellow-400'
      case 'high': return 'text-orange-400'
      default: return 'text-patina-cream'
    }
  }

  if (loading) {
    return (
      <div className="container mx-auto px-6">
        <div className="text-center">
          <div className="mx-auto mb-4 h-8 w-64 rounded shimmer"></div>
          <div className="mx-auto h-4 w-96 rounded shimmer"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {/* Header */}
        <div className="mb-16 text-center">
          <div className="eyebrow mb-6">Leather DNA</div>
          <h2 className="section-title mb-6">
            Material knowledge, presented beautifully.
          </h2>
          <p className="section-copy mx-auto max-w-3xl">
            Not all leather is created equal. Understand the science behind what makes 
            One8 Select&apos;s premium leather exceptional.
          </p>
        </div>

        {/* Leather Type Cards */}
        <div className="mb-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {leatherTypes.map((leather, idx) => (
            <motion.button
              key={leather.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => setSelectedLeather(leather)}
              className={`premium-card rounded-[1.5rem] p-6 text-left transition-all duration-300 ${
                selectedLeather?.id === leather.id
                  ? 'border-patina-gold/40 bg-patina-gold/6'
                  : 'hover-glow border-white/8'
              }`}
            >
              <h3 className="mb-2 text-xl font-semibold text-patina-ivory">{leather.name}</h3>
              <div className="mb-4 line-clamp-2 text-sm leading-7 text-patina-cream/58">
                {leather.description}
              </div>
              <div className="flex items-center gap-4 text-xs">
                <div className={`font-semibold uppercase tracking-[0.12em] ${getDurabilityColor(leather.durability_score)}`}>
                  Durability: {leather.durability_score}/10
                </div>
                <div className={`font-semibold uppercase tracking-[0.12em] ${getDifficultyColor(leather.care_difficulty)}`}>
                  Care: {leather.care_difficulty}
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Selected Leather Detail */}
        {selectedLeather && (
          <motion.div
            key={selectedLeather.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="premium-panel rounded-[2rem] p-8 md:p-10"
          >
            <div className="grid gap-8 md:grid-cols-2">
              {/* Left Column: Description & Aging */}
              <div>
                <div className="mb-3 text-xs uppercase tracking-[0.18em] text-patina-gold/72">
                  Selected profile
                </div>
                <h3 className="mb-4 font-display text-4xl text-patina-ivory">
                  {selectedLeather.name} Leather
                </h3>
                
                <p className="mb-6 leading-8 text-patina-cream/78">
                  {selectedLeather.description}
                </p>

                <div className="mb-6">
                  <h4 className="mb-3 text-lg font-semibold text-patina-ivory">
                    Aging Behavior
                  </h4>
                  <p className="leading-8 text-patina-cream/66">
                    {selectedLeather.aging_behavior}
                  </p>
                </div>

                {/* Characteristics */}
                {selectedLeather.characteristics && (
                  <div>
                    <h4 className="mb-3 text-lg font-semibold text-patina-ivory">
                      Key Characteristics
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      {Object.entries(selectedLeather.characteristics).map(([key, value]: [string, any]) => (
                        <div key={key} className="rounded-2xl border border-white/8 bg-patina-black/42 p-4">
                          <div className="mb-1 text-xs capitalize tracking-[0.08em] text-patina-cream/50">
                            {key.replace('_', ' ')}
                          </div>
                          <div className="font-semibold text-patina-gold-soft">{value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Stats & Timeline */}
              <div>
                {/* Stats Grid */}
                <div className="mb-6 grid grid-cols-2 gap-4">
                  <div className="rounded-2xl border border-white/8 bg-patina-black/42 p-5">
                    <div className="mb-2 text-sm text-patina-cream/50">Durability Score</div>
                    <div className={`text-3xl font-bold ${getDurabilityColor(selectedLeather.durability_score)}`}>
                      {selectedLeather.durability_score}/10
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/8 bg-patina-black/42 p-5">
                    <div className="mb-2 text-sm text-patina-cream/50">Care Difficulty</div>
                    <div className={`text-2xl font-bold ${getDifficultyColor(selectedLeather.care_difficulty)}`}>
                      {selectedLeather.care_difficulty}
                    </div>
                  </div>
                </div>

                {/* Patina Stages */}
                {selectedLeather.patina_stages && (
                  <div>
                    <h4 className="mb-4 text-lg font-semibold text-patina-ivory">
                      Patina Journey
                    </h4>
                    <div className="space-y-3">
                      {Object.entries(selectedLeather.patina_stages).map(([stage, description]: [string, any]) => (
                        <div key={stage} className="rounded-2xl border border-white/8 bg-white/[0.02] px-4 py-4">
                          <div className="mb-1 text-sm font-semibold uppercase tracking-[0.12em] text-patina-gold-soft">
                            {stage === 'new' ? 'Brand New' : 
                             stage === '3months' ? '3 Months' :
                             stage === '6months' ? '6 Months' :
                             stage === '1year' ? '1 Year' :
                             stage === '3years' ? '3 Years' : stage}
                          </div>
                          <div className="text-sm leading-7 text-patina-cream/68">{description}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Why It Matters */}
            <div className="mt-8 border-t border-white/8 pt-8">
              <h4 className="mb-4 text-lg font-semibold text-patina-ivory">
                Why {selectedLeather.name} Matters
              </h4>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="premium-card rounded-[1.5rem] p-5">
                  <div>
                    <div className="mb-1 text-patina-gold font-semibold">Premium Quality</div>
                    <div className="text-sm leading-7 text-patina-cream/68">
                      {selectedLeather.durability_score >= 9 ? 'Exceptional' : 
                       selectedLeather.durability_score >= 7 ? 'High-quality' : 'Quality'} materials 
                      that justify the investment
                    </div>
                  </div>
                </div>
                <div className="premium-card rounded-[1.5rem] p-5">
                  <div>
                    <div className="mb-1 text-patina-gold font-semibold">Ages Beautifully</div>
                    <div className="text-sm leading-7 text-patina-cream/68">
                      Develops unique character impossible to replicate
                    </div>
                  </div>
                </div>
                <div className="premium-card rounded-[1.5rem] p-5">
                  <div>
                    <div className="mb-1 text-patina-gold font-semibold">Sustainable Choice</div>
                    <div className="text-sm leading-7 text-patina-cream/68">
                      One quality pair beats 10 cheap replacements
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}
