'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { getProducts, getProductPatina } from '@/lib/api'

interface PatinaStage {
  stage: string
  months: number
  description: string
  color_shift: {
    hue: number
    saturation: number
    brightness: number
    sepia: number
    contrast: number
  }
}

export default function PatinaLab() {
  const [products, setProducts] = useState<any[]>([])
  const [selectedProduct, setSelectedProduct] = useState<any>(null)
  const [patinaStages, setPatinaStages] = useState<PatinaStage[]>([])
  const [timelineValue, setTimelineValue] = useState(0)
  const [currentStage, setCurrentStage] = useState<PatinaStage | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProducts()
  }, [])

  const loadProducts = async () => {
    try {
      const data = await getProducts()
      setProducts(data)
      if (data.length > 0) {
        selectProduct(data[0])
      }
    } catch (error) {
      console.error('Error loading products:', error)
    } finally {
      setLoading(false)
    }
  }

  const selectProduct = async (product: any) => {
    setSelectedProduct(product)
    setLoading(true)
    try {
      const patina = await getProductPatina(product.id)
      setPatinaStages(patina)
      setTimelineValue(0)
      if (patina.length > 0) {
        setCurrentStage(patina[0])
      }
    } catch (error) {
      console.error('Error loading patina:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleTimelineChange = (value: number) => {
    setTimelineValue(value)
    
    if (patinaStages.length === 0) return

    // Find the appropriate stage based on timeline value (0-100)
    const stageIndex = Math.floor((value / 100) * (patinaStages.length - 1))
    const nextStageIndex = Math.min(stageIndex + 1, patinaStages.length - 1)
    
    const currentStageData = patinaStages[stageIndex]
    const nextStageData = patinaStages[nextStageIndex]
    
    // Interpolate between stages if we're between them
    const stageProgress = ((value / 100) * (patinaStages.length - 1)) % 1
    
    const interpolated = {
      ...currentStageData,
      color_shift: {
        hue: currentStageData.color_shift.hue + 
          (nextStageData.color_shift.hue - currentStageData.color_shift.hue) * stageProgress,
        saturation: currentStageData.color_shift.saturation + 
          (nextStageData.color_shift.saturation - currentStageData.color_shift.saturation) * stageProgress,
        brightness: currentStageData.color_shift.brightness + 
          (nextStageData.color_shift.brightness - currentStageData.color_shift.brightness) * stageProgress,
        sepia: currentStageData.color_shift.sepia + 
          (nextStageData.color_shift.sepia - currentStageData.color_shift.sepia) * stageProgress,
        contrast: currentStageData.color_shift.contrast + 
          (nextStageData.color_shift.contrast - currentStageData.color_shift.contrast) * stageProgress,
      }
    }
    
    setCurrentStage(interpolated)
  }

  const getFilterCSS = () => {
    if (!currentStage) return 'none'
    
    const { hue, saturation, brightness, sepia, contrast } = currentStage.color_shift
    
    return `
      hue-rotate(${hue}deg)
      saturate(${saturation}%)
      brightness(${brightness}%)
      sepia(${sepia}%)
      contrast(${contrast}%)
    `
  }

  const getStageLabel = () => {
    if (!currentStage) return 'New'
    
    const labels = ['New', '3 Months', '6 Months', '1 Year', '3 Years']
    const index = Math.round((timelineValue / 100) * (labels.length - 1))
    return labels[index]
  }

  if (loading && products.length === 0) {
    return (
      <div className="container mx-auto px-6">
        <div className="text-center">
          <div className="inline-block shimmer w-64 h-8 rounded mb-4"></div>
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
            🔬 Patina Lab
          </h2>
          <p className="text-patina-cream/70 text-lg max-w-3xl mx-auto">
            Watch your leather transform over time. See exactly how your ₹{selectedProduct?.price?.toLocaleString() || '7,999'} investment 
            becomes <span className="text-patina-gold font-semibold">MORE valuable</span>, not less.
          </p>
        </div>

        {/* Product Selector */}
        <div className="mb-12">
          <label className="block text-patina-cream/80 mb-3 font-medium">Select Your Shoe:</label>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {products.map((product) => (
              <button
                key={product.id}
                onClick={() => selectProduct(product)}
                className={`p-4 rounded-lg border-2 transition-all duration-300 ${
                  selectedProduct?.id === product.id
                    ? 'border-patina-gold bg-patina-gold/10'
                    : 'border-patina-grey hover:border-patina-gold/50'
                }`}
              >
                <div className="text-sm font-medium text-patina-cream mb-1">{product.name}</div>
                <div className="text-xs text-patina-cream/50">{product.leather_type}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Patina Visualizer */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Product Image with Filter */}
          <motion.div
            className="relative aspect-square bg-patina-charcoal rounded-2xl overflow-hidden glass p-8"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <div
              className="w-full h-full bg-gradient-to-br from-leather-tan to-leather-cognac rounded-xl transition-all duration-500"
              style={{ filter: getFilterCSS() }}
            >
              {/* Placeholder shoe silhouette */}
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-9xl opacity-20">👞</div>
              </div>
            </div>
            
            {/* Stage indicator overlay */}
            <div className="absolute top-8 right-8 glass px-4 py-2 rounded-lg">
              <div className="text-patina-gold font-bold">{getStageLabel()}</div>
            </div>
          </motion.div>

          {/* Timeline Controls */}
          <div>
            <div className="mb-8">
              <h3 className="text-2xl font-display font-bold text-patina-cream mb-4">
                Time Travel Your Leather
              </h3>
              <p className="text-patina-cream/60 mb-6">
                Drag the timeline to see how {selectedProduct?.leather_type} leather develops its unique character
              </p>
              
              {/* Timeline Slider */}
              <div className="mb-8">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={timelineValue}
                  onChange={(e) => handleTimelineChange(Number(e.target.value))}
                  className="w-full"
                />
                
                {/* Stage markers */}
                <div className="flex justify-between mt-4 text-xs text-patina-cream/50">
                  <span>New</span>
                  <span>3mo</span>
                  <span>6mo</span>
                  <span>1yr</span>
                  <span>3yrs</span>
                </div>
              </div>

              {/* Current stage description */}
              <motion.div
                key={currentStage?.stage}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass p-6 rounded-xl"
              >
                <div className="text-patina-gold font-semibold mb-2">
                  What's Happening:
                </div>
                <p className="text-patina-cream/80">
                  {currentStage?.description || 'Select a product to see its aging journey'}
                </p>
              </motion.div>
            </div>

            {/* Key insights */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="text-patina-gold text-xl">✓</span>
                <span className="text-patina-cream/70 text-sm">
                  Premium leather INCREASES in value with age
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-patina-gold text-xl">✓</span>
                <span className="text-patina-cream/70 text-sm">
                  Every scratch tells YOUR unique story
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-patina-gold text-xl">✓</span>
                <span className="text-patina-cream/70 text-sm">
                  Synthetic shoes can never develop this character
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
