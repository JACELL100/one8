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
          <div className="shimmer w-64 h-8 rounded mx-auto mb-4"></div>
          <div className="shimmer w-96 h-4 rounded mx-auto"></div>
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
        <div className="text-center mb-16">
          <h2 className="font-display text-5xl md:text-6xl font-bold text-gold-gradient mb-6">
            📖 Leather DNA Encyclopedia
          </h2>
          <p className="text-patina-cream/70 text-lg max-w-3xl mx-auto">
            Not all leather is created equal. Understand the science behind what makes 
            One8 Select's premium leather exceptional.
          </p>
        </div>

        {/* Leather Type Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {leatherTypes.map((leather, idx) => (
            <motion.button
              key={leather.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              onClick={() => setSelectedLeather(leather)}
              className={`p-6 rounded-xl text-left transition-all duration-300 ${
                selectedLeather?.id === leather.id
                  ? 'glass border-2 border-patina-gold'
                  : 'glass hover:border-patina-gold/50 border-2 border-transparent'
              }`}
            >
              <h3 className="text-xl font-bold text-patina-gold mb-2">{leather.name}</h3>
              <div className="text-patina-cream/60 text-sm mb-4 line-clamp-2">
                {leather.description}
              </div>
              <div className="flex items-center gap-4 text-xs">
                <div className={`font-semibold ${getDurabilityColor(leather.durability_score)}`}>
                  Durability: {leather.durability_score}/10
                </div>
                <div className={`font-semibold ${getDifficultyColor(leather.care_difficulty)}`}>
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
            className="glass p-8 rounded-2xl"
          >
            <div className="grid md:grid-cols-2 gap-8">
              {/* Left Column: Description & Aging */}
              <div>
                <h3 className="text-3xl font-display font-bold text-patina-gold mb-4">
                  {selectedLeather.name} Leather
                </h3>
                
                <p className="text-patina-cream/80 mb-6 leading-relaxed">
                  {selectedLeather.description}
                </p>

                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-patina-cream mb-3">
                    Aging Behavior
                  </h4>
                  <p className="text-patina-cream/70 leading-relaxed">
                    {selectedLeather.aging_behavior}
                  </p>
                </div>

                {/* Characteristics */}
                {selectedLeather.characteristics && (
                  <div>
                    <h4 className="text-lg font-semibold text-patina-cream mb-3">
                      Key Characteristics
                    </h4>
                    <div className="grid grid-cols-2 gap-3">
                      {Object.entries(selectedLeather.characteristics).map(([key, value]: [string, any]) => (
                        <div key={key} className="bg-patina-black/50 p-3 rounded-lg">
                          <div className="text-patina-cream/60 text-xs capitalize mb-1">
                            {key.replace('_', ' ')}
                          </div>
                          <div className="text-patina-gold font-semibold">{value}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Stats & Timeline */}
              <div>
                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-patina-black/50 p-4 rounded-lg">
                    <div className="text-patina-cream/60 text-sm mb-2">Durability Score</div>
                    <div className={`text-3xl font-bold ${getDurabilityColor(selectedLeather.durability_score)}`}>
                      {selectedLeather.durability_score}/10
                    </div>
                  </div>
                  <div className="bg-patina-black/50 p-4 rounded-lg">
                    <div className="text-patina-cream/60 text-sm mb-2">Care Difficulty</div>
                    <div className={`text-2xl font-bold ${getDifficultyColor(selectedLeather.care_difficulty)}`}>
                      {selectedLeather.care_difficulty}
                    </div>
                  </div>
                </div>

                {/* Patina Stages */}
                {selectedLeather.patina_stages && (
                  <div>
                    <h4 className="text-lg font-semibold text-patina-cream mb-4">
                      Patina Journey
                    </h4>
                    <div className="space-y-3">
                      {Object.entries(selectedLeather.patina_stages).map(([stage, description]: [string, any]) => (
                        <div key={stage} className="border-l-2 border-patina-gold pl-4 py-2">
                          <div className="text-patina-gold font-semibold text-sm uppercase mb-1">
                            {stage === 'new' ? 'Brand New' : 
                             stage === '3months' ? '3 Months' :
                             stage === '6months' ? '6 Months' :
                             stage === '1year' ? '1 Year' :
                             stage === '3years' ? '3 Years' : stage}
                          </div>
                          <div className="text-patina-cream/70 text-sm">{description}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Why It Matters */}
            <div className="mt-8 pt-8 border-t border-patina-grey">
              <h4 className="text-lg font-semibold text-patina-cream mb-4">
                Why {selectedLeather.name} Matters
              </h4>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">💎</span>
                  <div>
                    <div className="text-patina-gold font-semibold mb-1">Premium Quality</div>
                    <div className="text-patina-cream/70 text-sm">
                      {selectedLeather.durability_score >= 9 ? 'Exceptional' : 
                       selectedLeather.durability_score >= 7 ? 'High-quality' : 'Quality'} materials 
                      that justify the investment
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">⏳</span>
                  <div>
                    <div className="text-patina-gold font-semibold mb-1">Ages Beautifully</div>
                    <div className="text-patina-cream/70 text-sm">
                      Develops unique character impossible to replicate
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🌍</span>
                  <div>
                    <div className="text-patina-gold font-semibold mb-1">Sustainable Choice</div>
                    <div className="text-patina-cream/70 text-sm">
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
