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
    <div className="premium-card hover-glow rounded-[1.5rem] p-6">
      <div className="mb-4 flex items-start justify-between">
        <div className="text-xs uppercase tracking-[0.18em] text-patina-cream/42">{icon}</div>
        {trend && (
          <div className="rounded-full bg-emerald-500/14 px-3 py-1 text-xs font-bold text-emerald-300">
            +{trend}%
          </div>
        )}
      </div>
      <div className="mb-1 text-3xl font-semibold text-patina-ivory">{value}</div>
      <div className="mb-1 font-medium text-patina-cream">{title}</div>
      <div className="text-sm leading-7 text-patina-cream/56">{subtitle}</div>
    </div>
  )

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
          <div className="eyebrow mb-6">Business Impact</div>
          <h2 className="section-title mb-6">
            Premium experience, measurable results.
          </h2>
          <p className="section-copy mx-auto max-w-3xl">
            How Patina Lab drives conversion, reduces returns, and creates community engagement 
            that no competitor can match.
          </p>
        </div>

        {/* Key Metrics */}
        {overview && (
          <>
            {/* Conversion Metrics */}
            <div className="mb-12">
              <h3 className="mb-6 font-display text-3xl text-patina-ivory">Revenue Impact</h3>
              <div className="grid gap-6 md:grid-cols-4">
                <MetricCard
                  icon="baseline"
                  title="Baseline Conversion"
                  value={`${overview.conversion_metrics.baseline_conversion_rate}%`}
                  subtitle="Without Patina Lab"
                />
                <MetricCard
                  icon="uplift"
                  title="With Patina Lab"
                  value={`${overview.conversion_metrics.with_patina_lab}%`}
                  subtitle="Active users"
                  trend={overview.conversion_metrics.uplift_percentage.toFixed(0)}
                />
                <MetricCard
                  icon="sales"
                  title="Additional Sales"
                  value={overview.conversion_metrics.additional_sales.toLocaleString()}
                  subtitle="Units moved"
                />
                <MetricCard
                  icon="revenue"
                  title="Revenue Impact"
                  value={`₹${(overview.conversion_metrics.revenue_impact_inr / 1000000).toFixed(1)}M`}
                  subtitle="In additional revenue"
                />
              </div>
            </div>

            {/* Engagement Metrics */}
            <div className="mb-12">
              <h3 className="mb-6 font-display text-3xl text-patina-ivory">Engagement Metrics</h3>
              <div className="grid gap-6 md:grid-cols-4">
                <MetricCard
                  icon="time"
                  title="Avg. Time on Site"
                  value={`${Math.floor(overview.engagement_metrics.avg_time_on_site_seconds / 60)}m ${overview.engagement_metrics.avg_time_on_site_seconds % 60}s`}
                  subtitle="5x industry average"
                />
                <MetricCard
                  icon="sessions"
                  title="Patina Lab Sessions"
                  value={overview.engagement_metrics.patina_lab_sessions.toLocaleString()}
                  subtitle="Users exploring timeline"
                />
                <MetricCard
                  icon="care"
                  title="Care Plans Generated"
                  value={overview.engagement_metrics.care_plans_generated.toLocaleString()}
                  subtitle="Personalized plans"
                />
                <MetricCard
                  icon="repeat"
                  title="Repeat Visitor Rate"
                  value={`${overview.engagement_metrics.repeat_visitor_rate}%`}
                  subtitle="Come back for care tips"
                />
              </div>
            </div>

            {/* Return Reduction */}
            <div className="mb-12">
              <div className="premium-panel rounded-[2rem] p-8 md:p-10">
                <div className="grid items-center gap-8 md:grid-cols-2">
                  <div>
                    <h3 className="mb-4 font-display text-3xl text-patina-ivory">
                      Return Reduction
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <div className="mb-1 text-sm text-patina-cream/50">Baseline Return Rate</div>
                        <div className="text-4xl font-bold text-red-400">
                          {overview.return_reduction.baseline_return_rate}%
                        </div>
                      </div>
                      <div>
                        <div className="mb-1 text-sm text-patina-cream/50">With Patina Education</div>
                        <div className="text-4xl font-bold text-emerald-300">
                          {overview.return_reduction.with_patina_education}%
                        </div>
                      </div>
                      <div className="border-t border-white/8 pt-4">
                        <div className="mb-2 text-lg font-bold text-patina-gold-soft">
                          {overview.return_reduction.reduction_percentage.toFixed(1)}% Reduction
                        </div>
                        <div className="text-sm leading-7 text-patina-cream/68">
                          {overview.return_reduction.comment}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="mb-4 font-display text-3xl text-patina-ivory">
                      Customer Satisfaction
                    </h3>
                    <div className="space-y-3">
                      <div className="rounded-2xl border border-white/8 bg-patina-black/42 p-4">
                        <div className="flex justify-between items-center">
                          <span className="text-patina-cream/70">NPS Score</span>
                          <span className="text-2xl font-bold text-patina-gold-soft">
                            {overview.post_purchase_engagement.nps_score}
                          </span>
                        </div>
                      </div>
                      <div className="rounded-2xl border border-white/8 bg-patina-black/42 p-4">
                        <div className="flex justify-between items-center">
                          <span className="text-patina-cream/70">Care Reminder Clicks</span>
                          <span className="text-2xl font-bold text-patina-gold-soft">
                            {overview.post_purchase_engagement.care_reminder_clicks.toLocaleString()}
                          </span>
                        </div>
                      </div>
                      <div className="rounded-2xl border border-white/8 bg-patina-black/42 p-4">
                        <div className="flex justify-between items-center">
                          <span className="text-patina-cream/70">Community Shares</span>
                          <span className="text-2xl font-bold text-patina-gold-soft">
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
            <h3 className="mb-6 font-display text-3xl text-patina-ivory">Most Viewed Products</h3>
            <div className="premium-panel rounded-[1.75rem] p-6">
              <div className="space-y-3">
                {patinaInterest.most_viewed_products.map((product: any, idx: number) => (
                  <div key={idx} className="flex flex-col gap-4 rounded-2xl border border-white/8 bg-patina-black/30 p-4 md:flex-row md:items-center md:justify-between">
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
                        <div className="font-bold text-patina-gold-soft">{product.views.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-patina-cream/60">Avg. Time</div>
                        <div className="font-bold text-patina-gold-soft">{product.avg_time_spent_seconds}s</div>
                      </div>
                      <div>
                        <div className="text-patina-cream/60">Conversion</div>
                        <div className="font-bold text-emerald-300">{product.conversion_rate}%</div>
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
            <h3 className="mb-6 font-display text-3xl text-patina-ivory">Viral & UGC Potential</h3>
            <div className="grid gap-6 md:grid-cols-3">
              <div className="premium-card rounded-[1.5rem] p-6">
                <h4 className="mb-4 text-lg font-semibold text-patina-ivory">Social Shares</h4>
                <div className="space-y-3">
                  {Object.entries(ugcMetrics.patina_journey_shares).map(([platform, count]: [string, any]) => (
                    <div key={platform} className="flex justify-between items-center">
                      <span className="text-patina-cream/70 capitalize">{platform}</span>
                      <span className="font-bold text-patina-gold-soft">{count}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="premium-card rounded-[1.5rem] p-6">
                <h4 className="mb-4 text-lg font-semibold text-patina-ivory">Viral Metrics</h4>
                <div className="space-y-3">
                  <div>
                    <div className="mb-1 text-sm text-patina-cream/50">Viral Potential Score</div>
                    <div className="text-3xl font-bold text-patina-gold-soft">
                      {ugcMetrics.viral_potential_score}/10
                    </div>
                  </div>
                  <div>
                    <div className="mb-1 text-sm text-patina-cream/50">Organic Reach</div>
                    <div className="text-2xl font-bold text-patina-gold-soft">
                      {(ugcMetrics.estimated_organic_reach / 1000).toFixed(1)}K
                    </div>
                  </div>
                </div>
              </div>

              <div className="premium-card rounded-[1.5rem] p-6">
                <h4 className="mb-4 text-lg font-semibold text-patina-ivory">Community Building</h4>
                <div className="space-y-3">
                  {Object.entries(ugcMetrics.community_building).map(([key, value]: [string, any]) => (
                    <div key={key}>
                      <div className="mb-1 text-sm capitalize text-patina-cream/50">
                        {key.replace(/_/g, ' ')}
                      </div>
                      <div className="text-xl font-bold text-patina-gold-soft">{value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Why This Matters for Hiring */}
        <div className="premium-panel rounded-[2rem] p-8 md:p-10">
          <h3 className="mb-6 text-center font-display text-3xl text-patina-ivory">
            Why This Project Matters for One8 Select
          </h3>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="premium-card rounded-[1.5rem] p-6 text-center">
              <div className="mb-2 text-xs uppercase tracking-[0.18em] text-patina-gold/72">Pricing</div>
              <div className="mb-2 font-semibold text-patina-gold-soft">Justifies Premium Pricing</div>
              <div className="text-sm leading-7 text-patina-cream/68">
                Visual proof that ₹7,000+ shoes become MORE valuable, not less
              </div>
            </div>
            <div className="premium-card rounded-[1.5rem] p-6 text-center">
              <div className="mb-2 text-xs uppercase tracking-[0.18em] text-patina-gold/72">Retention</div>
              <div className="mb-2 font-semibold text-patina-gold-soft">Post-Purchase Engagement</div>
              <div className="text-sm leading-7 text-patina-cream/68">
                Care reminders keep customers coming back, creating repeat purchases
              </div>
            </div>
            <div className="premium-card rounded-[1.5rem] p-6 text-center">
              <div className="mb-2 text-xs uppercase tracking-[0.18em] text-patina-gold/72">Positioning</div>
              <div className="mb-2 font-semibold text-patina-gold-soft">First-Mover Advantage</div>
              <div className="text-sm leading-7 text-patina-cream/68">
                No footwear brand in India (or globally) is doing this
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
