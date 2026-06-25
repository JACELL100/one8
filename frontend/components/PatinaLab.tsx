'use client'

import { useState, useEffect, useCallback } from 'react'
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

  const selectProduct = useCallback(async (product: any) => {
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
  }, [])

  const loadProducts = useCallback(async () => {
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
  }, [selectProduct])

  useEffect(() => {
    loadProducts()
  }, [loadProducts])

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
          <div className="mb-4 inline-block h-8 w-64 rounded shimmer"></div>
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
          <div className="eyebrow mb-6">Patina Lab</div>
          <h2 className="section-title mb-6">
            Watch character take shape.
          </h2>
          <p className="section-copy mx-auto max-w-3xl">
            Watch your leather transform over time. See exactly how your ₹{selectedProduct?.price?.toLocaleString() || '7,999'} investment 
            becomes <span className="font-semibold text-patina-gold-soft">more valuable</span>, not less.
          </p>
        </div>

        {/* Product Selector */}
        <div className="mb-12">
          <label className="mb-4 block text-sm font-medium uppercase tracking-[0.14em] text-patina-cream/55">
            Select your shoe
          </label>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {products.map((product) => (
              <button
                key={product.id}
                onClick={() => selectProduct(product)}
                className={`premium-card rounded-2xl p-4 text-left transition-all duration-300 ${
                  selectedProduct?.id === product.id
                    ? 'border-patina-gold/40 bg-patina-gold/6'
                    : 'hover-glow border-white/8'
                }`}
              >
                <div className="mb-1 text-sm font-medium text-patina-ivory">{product.name}</div>
                <div className="text-xs uppercase tracking-[0.14em] text-patina-cream/42">{product.leather_type}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Patina Visualizer */}
        <div className="grid items-center gap-10 md:grid-cols-2">
          {/* Product Image with Filter */}
          <motion.div
            className="premium-panel relative aspect-square overflow-hidden rounded-[2rem] p-8"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <div
              className="h-full w-full rounded-[1.5rem] bg-gradient-to-br from-leather-tan via-[#c88b5c] to-leather-cognac transition-all duration-500"
              style={{ filter: getFilterCSS() }}
            >
              {/* Placeholder shoe silhouette */}
              <div className="flex h-full w-full items-center justify-center">
                <div className="text-9xl opacity-15">👞</div>
              </div>
            </div>
            
            {/* Stage indicator overlay */}
            <div className="absolute right-8 top-8 rounded-full border border-patina-gold/18 bg-patina-black/55 px-4 py-2 backdrop-blur-md">
              <div className="text-sm font-semibold uppercase tracking-[0.12em] text-patina-gold-soft">{getStageLabel()}</div>
            </div>
          </motion.div>

          {/* Timeline Controls */}
          <div>
            <div className="mb-8">
              <h3 className="mb-4 font-display text-4xl text-patina-ivory">
                Time travel your leather
              </h3>
              <p className="mb-8 max-w-xl text-base leading-8 text-patina-cream/60">
                Drag the timeline to see how {selectedProduct?.leather_type} leather develops its unique character
              </p>
              
              {/* Timeline Slider */}
              <div className="premium-card mb-8 rounded-[1.5rem] p-6">
                <div className="mb-4 text-xs uppercase tracking-[0.18em] text-patina-cream/42">
                  Aging horizon
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={timelineValue}
                  onChange={(e) => handleTimelineChange(Number(e.target.value))}
                  className="w-full"
                />
                
                {/* Stage markers */}
                <div className="mt-4 flex justify-between text-xs uppercase tracking-[0.12em] text-patina-cream/45">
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
                className="premium-panel rounded-[1.5rem] p-6"
              >
                <div className="mb-2 text-xs uppercase tracking-[0.18em] text-patina-gold/75">
                  What&apos;s happening
                </div>
                <p className="text-base leading-8 text-patina-cream/78">
                  {currentStage?.description || 'Select a product to see its aging journey'}
                </p>
              </motion.div>
            </div>

            {/* Key insights */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="mt-1 text-patina-gold text-xl">✓</span>
                <span className="text-sm leading-7 text-patina-cream/66">
                  Premium leather increases in value with age
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1 text-patina-gold text-xl">✓</span>
                <span className="text-sm leading-7 text-patina-cream/66">
                  Every scratch tells your unique story
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1 text-patina-gold text-xl">✓</span>
                <span className="text-sm leading-7 text-patina-cream/66">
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
