'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { getAnalyticsOverview, getPatinaInterest, getCareEngagement, getUGCMetrics } from '@/lib/api'

export default function BusinessDashboard() {
  const [overview, setOverview] = useState<any>(null)
  const [patinaInterest, setPatinaInterest] = useState<any>(null)
  const [careEngagement, setCareEngagement] = useState<any>(null)
  const [ugcMetrics, setUGCMetrics] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadAnalytics()
  }, [])

  const loadAnalytics = async () => {
    try {
      const [overviewData, patinaData, careData, ugcData] = await Promise.all([
        getAnalyticsOverview(),
        getPatinaInterest(),
        getCareEngagement(),
        getUGCMetrics()
      ])
      
      setOverview(overviewData)
      setPatinaInterest(patinaData)
      setCareEngagement(careData)
      setUGCMetrics(ugcData)
    } catch (error) {
      console.error('Error loading analytics:', error)
    } finally {
      setLoading(false)
    }
  }

  const MetricCard = ({ title, value, subtitle, trend, icon }: any) => (
    <div className="glass p-6 rounded-xl hover-glow">
      <div className="flex items-start justify-between mb-3">
        <div className="text-3xl">{icon}</div>
        {trend && (
          <div className="px-3 py-1 bg-green-500/20 text-green-400 text-xs font-bold rounded-full">
            +{trend}%
          </div>
        )}
      </div>
      <div className="text-3xl font-bold text-patina-gold mb-1">{value}</div>
      <div className="text-patina-cream font-medium mb-1">{title}</div>
      <div className="text-patina-cream/60 text-sm">{subtitle}</div>
    </div>
  )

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
            📊 Business Impact Dashboard
          </h2>
          <p className="text-patina-cream/70 text-lg max-w-3xl mx-auto">
            How Patina Lab drives conversion, reduces returns, and creates community engagement 
            that no competitor can match.
          </p>
        </div>

        {/* Key Metrics */}
        {overview && (
          <>
            {/* Conversion Metrics */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-patina-cream mb-6">💰 Revenue Impact</h3>
              <div className="grid md:grid-cols-4 gap-6">
                <MetricCard
                  icon="🎯"
                  title="Baseline Conversion"
                  value={`${overview.conversion_metrics.baseline_conversion_rate}%`}
                  subtitle="Without Patina Lab"
                />
                <MetricCard
                  icon="🚀"
                  title="With Patina Lab"
                  value={`${overview.conversion_metrics.with_patina_lab}%`}
                  subtitle="Active users"
                  trend={overview.conversion_metrics.uplift_percentage.toFixed(0)}
                />
                <MetricCard
                  icon="💎"
                  title="Additional Sales"
                  value={overview.conversion_metrics.additional_sales.toLocaleString()}
                  subtitle="Units moved"
                />
                <MetricCard
                  icon="💵"
                  title="Revenue Impact"
                  value={`₹${(overview.conversion_metrics.revenue_impact_inr / 1000000).toFixed(1)}M`}
                  subtitle="In additional revenue"
                />
              </div>
            </div>

            {/* Engagement Metrics */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-patina-cream mb-6">🔥 Engagement Metrics</h3>
              <div className="grid md:grid-cols-4 gap-6">
                <MetricCard
                  icon="⏱️"
                  title="Avg. Time on Site"
                  value={`${Math.floor(overview.engagement_metrics.avg_time_on_site_seconds / 60)}m ${overview.engagement_metrics.avg_time_on_site_seconds % 60}s`}
                  subtitle="5x industry average"
                />
                <MetricCard
                  icon="🔬"
                  title="Patina Lab Sessions"
                  value={overview.engagement_metrics.patina_lab_sessions.toLocaleString()}
                  subtitle="Users exploring timeline"
                />
                <MetricCard
                  icon="🌧️"
                  title="Care Plans Generated"
                  value={overview.engagement_metrics.care_plans_generated.toLocaleString()}
                  subtitle="Personalized plans"
                />
                <MetricCard
                  icon="🔁"
                  title="Repeat Visitor Rate"
                  value={`${overview.engagement_metrics.repeat_visitor_rate}%`}
                  subtitle="Come back for care tips"
                />
              </div>
            </div>

            {/* Return Reduction */}
            <div className="mb-12">
              <div className="glass p-8 rounded-xl">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h3 className="text-2xl font-bold text-patina-cream mb-4">
                      📦 Return Reduction
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <div className="text-patina-cream/60 text-sm mb-1">Baseline Return Rate</div>
                        <div className="text-4xl font-bold text-red-400">
                          {overview.return_reduction.baseline_return_rate}%
                        </div>
                      </div>
                      <div>
                        <div className="text-patina-cream/60 text-sm mb-1">With Patina Education</div>
                        <div className="text-4xl font-bold text-green-400">
                          {overview.return_reduction.with_patina_education}%
                        </div>
                      </div>
                      <div className="pt-4 border-t border-patina-grey">
                        <div className="text-patina-gold font-bold text-lg mb-2">
                          {overview.return_reduction.reduction_percentage.toFixed(1)}% Reduction
                        </div>
                        <div className="text-patina-cream/70 text-sm">
                          {overview.return_reduction.comment}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-2xl font-bold text-patina-cream mb-4">
                      😊 Customer Satisfaction
                    </h3>
                    <div className="space-y-3">
                      <div className="bg-patina-black/50 p-4 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="text-patina-cream/70">NPS Score</span>
                          <span className="text-2xl font-bold text-patina-gold">
                            {overview.post_purchase_engagement.nps_score}
                          </span>
                        </div>
                      </div>
                      <div className="bg-patina-black/50 p-4 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="text-patina-cream/70">Care Reminder Clicks</span>
                          <span className="text-2xl font-bold text-patina-gold">
                            {overview.post_purchase_engagement.care_reminder_clicks.toLocaleString()}
                          </span>
                        </div>
                      </div>
                      <div className="bg-patina-black/50 p-4 rounded-lg">
                        <div className="flex justify-between items-center">
                          <span className="text-patina-cream/70">Community Shares</span>
                          <span className="text-2xl font-bold text-patina-gold">
                            {overview.post_purchase_engagement.community_patina_shares.toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Patina Interest */}
        {patinaInterest && (
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-patina-cream mb-6">🔬 Most Viewed Products</h3>
            <div className="glass p-6 rounded-xl">
              <div className="space-y-3">
                {patinaInterest.most_viewed_products.map((product: any, idx: number) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-patina-black/30 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="text-2xl font-bold text-patina-gold/50">#{idx + 1}</div>
                      <div>
                        <div className="font-semibold text-patina-cream">{product.product_name}</div>
                        <div className="text-sm text-patina-cream/60">{product.leather_type} leather</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-8 text-sm">
                      <div>
                        <div className="text-patina-cream/60">Views</div>
                        <div className="text-patina-gold font-bold">{product.views.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-patina-cream/60">Avg. Time</div>
                        <div className="text-patina-gold font-bold">{product.avg_time_spent_seconds}s</div>
                      </div>
                      <div>
                        <div className="text-patina-cream/60">Conversion</div>
                        <div className="text-green-400 font-bold">{product.conversion_rate}%</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* UGC Potential */}
        {ugcMetrics && (
          <div className="mb-12">
            <h3 className="text-2xl font-bold text-patina-cream mb-6">📱 Viral & UGC Potential</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="glass p-6 rounded-xl">
                <h4 className="text-lg font-semibold text-patina-cream mb-4">Social Shares</h4>
                <div className="space-y-3">
                  {Object.entries(ugcMetrics.patina_journey_shares).map(([platform, count]: [string, any]) => (
                    <div key={platform} className="flex justify-between items-center">
                      <span className="text-patina-cream/70 capitalize">{platform}</span>
                      <span className="text-patina-gold font-bold">{count}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass p-6 rounded-xl">
                <h4 className="text-lg font-semibold text-patina-cream mb-4">Viral Metrics</h4>
                <div className="space-y-3">
                  <div>
                    <div className="text-patina-cream/60 text-sm mb-1">Viral Potential Score</div>
                    <div className="text-3xl font-bold text-patina-gold">
                      {ugcMetrics.viral_potential_score}/10
                    </div>
                  </div>
                  <div>
                    <div className="text-patina-cream/60 text-sm mb-1">Organic Reach</div>
                    <div className="text-2xl font-bold text-patina-gold">
                      {(ugcMetrics.estimated_organic_reach / 1000).toFixed(1)}K
                    </div>
                  </div>
                </div>
              </div>

              <div className="glass p-6 rounded-xl">
                <h4 className="text-lg font-semibold text-patina-cream mb-4">Community Building</h4>
                <div className="space-y-3">
                  {Object.entries(ugcMetrics.community_building).map(([key, value]: [string, any]) => (
                    <div key={key}>
                      <div className="text-patina-cream/60 text-sm mb-1 capitalize">
                        {key.replace(/_/g, ' ')}
                      </div>
                      <div className="text-xl font-bold text-patina-gold">{value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Why This Matters for Hiring */}
        <div className="glass p-8 rounded-xl">
          <h3 className="text-2xl font-bold text-patina-cream mb-6 text-center">
            🎯 Why This Project Matters for One8 Select
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-3">💎</div>
              <div className="font-semibold text-patina-gold mb-2">Justifies Premium Pricing</div>
              <div className="text-patina-cream/70 text-sm">
                Visual proof that ₹7,000+ shoes become MORE valuable, not less
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">🔁</div>
              <div className="font-semibold text-patina-gold mb-2">Post-Purchase Engagement</div>
              <div className="text-patina-cream/70 text-sm">
                Care reminders keep customers coming back, creating repeat purchases
              </div>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">🚀</div>
              <div className="font-semibold text-patina-gold mb-2">First-Mover Advantage</div>
              <div className="text-patina-cream/70 text-sm">
                No footwear brand in India (or globally) is doing this
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
