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
      case 'critical': return 'bg-red-500/20 border-red-500 text-red-400'
      case 'high': return 'bg-orange-500/20 border-orange-500 text-orange-400'
      case 'moderate': return 'bg-yellow-500/20 border-yellow-500 text-yellow-400'
      default: return 'bg-green-500/20 border-green-500 text-green-400'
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
        <div className="text-center mb-16">
          <h2 className="font-display text-5xl md:text-6xl font-bold text-gold-gradient mb-6">
            🌧️ Climate-Smart Care Engine
          </h2>
          <p className="text-patina-cream/70 text-lg max-w-3xl mx-auto">
            Your leather needs different care in Mumbai's monsoon vs Delhi's dry winter. 
            Get a personalized care calendar based on your location.
          </p>
        </div>

        {/* Selection Form */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="glass p-8 rounded-2xl">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {/* City Selector */}
              <div>
                <label className="block text-patina-cream/80 mb-3 font-medium">
                  Your City:
                </label>
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full bg-patina-black/50 border border-patina-grey text-patina-cream rounded-lg px-4 py-3 focus:border-patina-gold focus:outline-none"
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
                <label className="block text-patina-cream/80 mb-3 font-medium">
                  Your Shoe:
                </label>
                <select
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  className="w-full bg-patina-black/50 border border-patina-grey text-patina-cream rounded-lg px-4 py-3 focus:border-patina-gold focus:outline-none"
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
              className="w-full btn-premium disabled:opacity-50 disabled:cursor-not-allowed"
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
            <div className="glass p-6 rounded-xl mb-8">
              <div className="flex flex-wrap items-center gap-6">
                <div>
                  <div className="text-patina-cream/60 text-sm mb-1">Location</div>
                  <div className="text-patina-gold font-semibold text-xl">
                    {carePlan.location.city}, {carePlan.location.state}
                  </div>
                </div>
                <div className="h-8 w-px bg-patina-grey"></div>
                <div>
                  <div className="text-patina-cream/60 text-sm mb-1">Climate</div>
                  <div className="text-patina-cream font-semibold">
                    {carePlan.location.climate_type} • {carePlan.location.current_season}
                  </div>
                </div>
                <div className="h-8 w-px bg-patina-grey"></div>
                <div>
                  <div className="text-patina-cream/60 text-sm mb-1">Humidity</div>
                  <div className="text-patina-cream font-semibold">
                    {carePlan.location.humidity}%
                  </div>
                </div>
                <div className="h-8 w-px bg-patina-grey"></div>
                <div>
                  <div className="text-patina-cream/60 text-sm mb-1">Priority</div>
                  <div className="text-patina-gold font-semibold">
                    {carePlan.location.care_priority}
                  </div>
                </div>
              </div>
            </div>

            {/* AI Recommendations */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              {/* Immediate Actions */}
              <div className="glass p-6 rounded-xl">
                <h3 className="text-xl font-bold text-patina-gold mb-4 flex items-center gap-2">
                  <span>⚡</span> Immediate Actions
                </h3>
                <div className="space-y-3">
                  {carePlan.ai_recommendations?.immediate_actions?.map((action: any, idx: number) => (
                    <div key={idx} className="border-l-2 border-patina-gold pl-4 py-2">
                      <div className="font-semibold text-patina-cream mb-1">{action.title}</div>
                      <div className="text-patina-cream/70 text-sm">{action.description}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Monthly Routine */}
              <div className="glass p-6 rounded-xl">
                <h3 className="text-xl font-bold text-patina-gold mb-4 flex items-center gap-2">
                  <span>📅</span> Monthly Routine
                </h3>
                <div className="space-y-3">
                  {carePlan.ai_recommendations?.monthly_routine?.map((routine: any, idx: number) => (
                    <div key={idx} className="border-l-2 border-patina-gold/50 pl-4 py-2">
                      <div className="font-semibold text-patina-cream mb-1">{routine.title}</div>
                      <div className="text-patina-cream/70 text-sm">{routine.description}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Seasonal Precautions */}
              <div className="glass p-6 rounded-xl">
                <h3 className="text-xl font-bold text-patina-gold mb-4 flex items-center gap-2">
                  <span>🌤️</span> Seasonal Precautions
                </h3>
                <div className="space-y-3">
                  {carePlan.ai_recommendations?.seasonal_precautions?.map((precaution: any, idx: number) => (
                    <div key={idx} className="border-l-2 border-orange-500 pl-4 py-2">
                      <div className="font-semibold text-patina-cream mb-1">{precaution.title}</div>
                      <div className="text-patina-cream/70 text-sm">{precaution.description}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recommended Products */}
              <div className="glass p-6 rounded-xl">
                <h3 className="text-xl font-bold text-patina-gold mb-4 flex items-center gap-2">
                  <span>🧴</span> Recommended Products
                </h3>
                <div className="space-y-3">
                  {carePlan.ai_recommendations?.recommended_products?.map((product: any, idx: number) => (
                    <div key={idx} className="border-l-2 border-green-500 pl-4 py-2">
                      <div className="font-semibold text-patina-cream mb-1">{product.title}</div>
                      <div className="text-patina-cream/70 text-sm">{product.description}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Climate-Specific Tips */}
            {carePlan.climate_specific_tips && carePlan.climate_specific_tips.length > 0 && (
              <div className="glass p-6 rounded-xl">
                <h3 className="text-xl font-bold text-patina-gold mb-6">
                  Climate-Specific Expert Tips
                </h3>
                <div className="grid md:grid-cols-3 gap-4">
                  {carePlan.climate_specific_tips.map((tip: any, idx: number) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-lg border ${getUrgencyColor(tip.urgency)}`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold uppercase tracking-wider">
                          {tip.urgency}
                        </span>
                        <span className="text-xs text-patina-cream/50">{tip.frequency}</span>
                      </div>
                      <div className="font-semibold text-patina-cream mb-2">{tip.title}</div>
                      <div className="text-sm text-patina-cream/70">{tip.description}</div>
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
