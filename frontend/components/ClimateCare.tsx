'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { getCities, createCarePlan, getProducts } from '@/lib/api'

export default function ClimateCare() {
  const [cities, setCities] = useState<any[]>([])
  const [products, setProducts] = useState<any[]>([])
  const [selectedCity, setSelectedCity] = useState('')
  const [selectedProduct, setSelectedProduct] = useState('')
  const [carePlan, setCarePlan] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const [citiesData, productsData] = await Promise.all([
        getCities(),
        getProducts()
      ])
      setCities(citiesData.cities || [])
      setProducts(productsData)
    } catch (error) {
      console.error('Error loading data:', error)
    }
  }

  const generateCarePlan = async () => {
    if (!selectedCity || !selectedProduct) return

    setLoading(true)
    try {
      const plan = await createCarePlan(selectedCity, selectedProduct)
      setCarePlan(plan)
    } catch (error) {
      console.error('Error generating care plan:', error)
    } finally {
      setLoading(false)
    }
  }

  const getUrgencyColor = (urgency: string) => {
    switch (urgency?.toLowerCase()) {
      case 'critical': return 'bg-red-500/12 border-red-400/30 text-red-300'
      case 'high': return 'bg-orange-500/12 border-orange-400/30 text-orange-300'
      case 'moderate': return 'bg-yellow-500/12 border-yellow-300/30 text-yellow-200'
      default: return 'bg-emerald-500/12 border-emerald-400/30 text-emerald-300'
    }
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
          <div className="eyebrow mb-6">Climate Care</div>
          <h2 className="section-title mb-6">
            Care that adapts to place.
          </h2>
          <p className="section-copy mx-auto max-w-3xl">
            Your leather needs different care in Mumbai&apos;s monsoon vs Delhi&apos;s dry winter. 
            Get a personalized care calendar based on your location.
          </p>
        </div>

        {/* Selection Form */}
        <div className="mx-auto mb-12 max-w-5xl">
          <div className="premium-panel rounded-[2rem] p-8 md:p-10">
            <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
              <div>
                <div className="text-xs uppercase tracking-[0.18em] text-patina-gold/75">
                  Personalized routine
                </div>
                <div className="mt-3 font-display text-3xl text-patina-ivory">
                  Build your care brief
                </div>
              </div>
              <p className="max-w-xl text-sm leading-7 text-patina-cream/55">
                Match city climate and leather profile to a premium upkeep cadence that feels tailored rather than generic.
              </p>
            </div>

            <div className="mb-6 grid gap-6 md:grid-cols-2">
              {/* City Selector */}
              <div>
                <label className="mb-3 block text-sm font-medium uppercase tracking-[0.14em] text-patina-cream/55">
                  Your city
                </label>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="premium-input w-full px-4 py-3.5"
                >
                  <option value="">Select your city</option>
                  {cities.map((city) => (
                    <option key={city.city} value={city.city}>
                      {city.city}, {city.state} ({city.climate_type})
                    </option>
                  ))}
                </select>
              </div>

              {/* Product Selector */}
              <div>
                <label className="mb-3 block text-sm font-medium uppercase tracking-[0.14em] text-patina-cream/55">
                  Your shoe
                </label>
                <select
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  className="premium-input w-full px-4 py-3.5"
                >
                  <option value="">Select your product</option>
                  {products.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.name} ({product.leather_type})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              onClick={generateCarePlan}
              disabled={!selectedCity || !selectedProduct || loading}
              className="btn-premium w-full disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? 'Generating Care Plan...' : 'Generate My Care Plan'}
            </button>
          </div>
        </div>

        {/* Care Plan Display */}
        {carePlan && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-6xl mx-auto"
          >
            {/* Location Summary */}
            <div className="premium-panel mb-8 rounded-[1.75rem] p-6">
              <div className="flex flex-wrap items-center gap-6">
                <div>
                  <div className="mb-1 text-sm text-patina-cream/50">Location</div>
                  <div className="text-xl font-semibold text-patina-gold-soft">
                    {carePlan.location.city}, {carePlan.location.state}
                  </div>
                </div>
                <div className="h-8 w-px bg-white/10"></div>
                <div>
                  <div className="mb-1 text-sm text-patina-cream/50">Climate</div>
                  <div className="font-semibold text-patina-cream">
                    {carePlan.location.climate_type} • {carePlan.location.current_season}
                  </div>
                </div>
                <div className="h-8 w-px bg-white/10"></div>
                <div>
                  <div className="mb-1 text-sm text-patina-cream/50">Humidity</div>
                  <div className="font-semibold text-patina-cream">
                    {carePlan.location.humidity}%
                  </div>
                </div>
                <div className="h-8 w-px bg-white/10"></div>
                <div>
                  <div className="mb-1 text-sm text-patina-cream/50">Priority</div>
                  <div className="font-semibold text-patina-gold-soft">
                    {carePlan.location.care_priority}
                  </div>
                </div>
              </div>
            </div>

            {/* AI Recommendations */}
            <div className="mb-8 grid gap-6 md:grid-cols-2">
              {/* Immediate Actions */}
              <div className="premium-card rounded-[1.5rem] p-6">
                <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold text-patina-ivory">
                  <span className="text-patina-gold">01</span> Immediate Actions
                </h3>
                <div className="space-y-3">
                  {carePlan.ai_recommendations?.immediate_actions?.map((action: any, idx: number) => (
                    <div key={idx} className="rounded-2xl border border-white/8 bg-white/[0.02] px-4 py-4">
                      <div className="mb-1 font-semibold text-patina-cream">{action.title}</div>
                      <div className="text-sm leading-7 text-patina-cream/68">{action.description}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Monthly Routine */}
              <div className="premium-card rounded-[1.5rem] p-6">
                <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold text-patina-ivory">
                  <span className="text-patina-gold">02</span> Monthly Routine
                </h3>
                <div className="space-y-3">
                  {carePlan.ai_recommendations?.monthly_routine?.map((routine: any, idx: number) => (
                    <div key={idx} className="rounded-2xl border border-white/8 bg-white/[0.02] px-4 py-4">
                      <div className="mb-1 font-semibold text-patina-cream">{routine.title}</div>
                      <div className="text-sm leading-7 text-patina-cream/68">{routine.description}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Seasonal Precautions */}
              <div className="premium-card rounded-[1.5rem] p-6">
                <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold text-patina-ivory">
                  <span className="text-patina-gold">03</span> Seasonal Precautions
                </h3>
                <div className="space-y-3">
                  {carePlan.ai_recommendations?.seasonal_precautions?.map((precaution: any, idx: number) => (
                    <div key={idx} className="rounded-2xl border border-white/8 bg-white/[0.02] px-4 py-4">
                      <div className="mb-1 font-semibold text-patina-cream">{precaution.title}</div>
                      <div className="text-sm leading-7 text-patina-cream/68">{precaution.description}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Products */}
              <div className="premium-card rounded-[1.5rem] p-6">
                <h3 className="mb-4 flex items-center gap-2 text-xl font-semibold text-patina-ivory">
                  <span className="text-patina-gold">04</span> Recommended Products
                </h3>
                <div className="space-y-3">
                  {carePlan.ai_recommendations?.recommended_products?.map((product: any, idx: number) => (
                    <div key={idx} className="rounded-2xl border border-white/8 bg-white/[0.02] px-4 py-4">
                      <div className="mb-1 font-semibold text-patina-cream">{product.title}</div>
                      <div className="text-sm leading-7 text-patina-cream/68">{product.description}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Climate-Specific Tips */}
            {carePlan.climate_specific_tips && carePlan.climate_specific_tips.length > 0 && (
              <div className="premium-panel rounded-[1.75rem] p-6">
                <h3 className="mb-6 text-xl font-semibold text-patina-ivory">
                  Climate-Specific Expert Tips
                </h3>
                <div className="grid gap-4 md:grid-cols-3">
                  {carePlan.climate_specific_tips.map((tip: any, idx: number) => (
                    <div
                      key={idx}
                      className={`rounded-2xl border p-4 ${getUrgencyColor(tip.urgency)}`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold uppercase tracking-[0.14em]">
                          {tip.urgency}
                        </span>
                        <span className="text-xs text-patina-cream/50">{tip.frequency}</span>
                      </div>
                      <div className="mb-2 font-semibold text-patina-cream">{tip.title}</div>
                      <div className="text-sm leading-7 text-patina-cream/70">{tip.description}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </motion.div>
    </div>
  )
}
