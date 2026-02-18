'use client'

import { Card } from '@/components/ui/card'
import { motion } from 'framer-motion'

/**
 * Intelligence Feature Grid - Mini-UIs showcasing capabilities
 * HS Code breakdown, AI Gatekeeper, and market insights
 */
export function IntelligenceFeatureGrid() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section id="intelligence" className="py-24 bg-gradient-to-b from-[#FDFCF8] to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-playfair font-bold text-[#1A1A1A] mb-4">
            Intelligence You Can't Find
          </h2>
          <p className="text-lg text-[#4B5563] max-w-2xl mx-auto">
            Deep product analysis, real-time tariff intelligence, and AI-powered negotiation—all in one interface.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-3 gap-8"
        >
          {/* Feature 1: HS Code Deep-Dive */}
          <motion.div variants={itemVariants}>
            <Card className="p-6 border border-[#E6E4D9] bg-white/40 backdrop-blur-sm h-full">
              <h3 className="text-lg font-semibold text-[#1A1A1A] mb-4">HS Code Deep-Dive</h3>
              
              {/* Mini UI: Product Breakdown */}
              <div className="space-y-3 mb-6">
                <div className="bg-[#FDFCF8] border border-[#E6E4D9] rounded-lg p-3">
                  <p className="text-xs font-medium text-[#4B5563]">Product: Denim Jeans</p>
                  <div className="mt-2 space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-[#4B5563]">Cotton</span>
                      <span className="font-semibold text-[#0F3D39]">98%</span>
                    </div>
                    <div className="w-full bg-[#E6E4D9] rounded h-1.5 overflow-hidden">
                      <div className="bg-[#0F3D39] h-full" style={{ width: '98%' }} />
                    </div>
                  </div>
                  <div className="mt-2 space-y-2">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-[#4B5563]">Elastane</span>
                      <span className="font-semibold text-[#0F3D39]">2%</span>
                    </div>
                    <div className="w-full bg-[#E6E4D9] rounded h-1.5 overflow-hidden">
                      <div className="bg-[#4A6C6F] h-full" style={{ width: '2%' }} />
                    </div>
                  </div>
                </div>

                <div className="bg-[#FDFCF8] border border-[#E6E4D9] rounded-lg p-3">
                  <p className="text-xs font-medium text-[#0F3D39] mb-2">HS Code: 6204.62.20</p>
                  <p className="text-xs text-[#4B5563]">Women's denim trousers, not knitted</p>
                  <p className="text-xs text-[#4B5563] mt-1">Base Duty: 16.5% (US), 0% (UK)</p>
                </div>
              </div>

              <p className="text-sm text-[#4B5563]">
                Automatically break down products into components, trace sourcing origins, and identify duty optimization opportunities.
              </p>
            </Card>
          </motion.div>

          {/* Feature 2: AI Gatekeeper */}
          <motion.div variants={itemVariants}>
            <Card className="p-6 border border-[#E6E4D9] bg-white/40 backdrop-blur-sm h-full">
              <h3 className="text-lg font-semibold text-[#1A1A1A] mb-4">AI Negotiation Agent</h3>
              
              {/* Mini UI: Chat Exchange */}
              <div className="space-y-3 mb-6 bg-[#FDFCF8] border border-[#E6E4D9] rounded-lg p-3 text-xs">
                {/* Buyer Message */}
                <div className="flex justify-end">
                  <div className="bg-[#0F3D39] text-white rounded-lg rounded-tr-none px-3 py-2 max-w-xs">
                    Can you negotiate $8/unit for 5K units?
                  </div>
                </div>

                {/* AI Response */}
                <div className="flex justify-start">
                  <div className="bg-white border border-[#E6E4D9] text-[#1A1A1A] rounded-lg rounded-tl-none px-3 py-2 max-w-xs">
                    <p className="font-semibold text-[#0F3D39]">Based on market data:</p>
                    <p className="mt-1 text-[#4B5563]">Raw cotton +12%, floor price: $9.20/unit</p>
                    <p className="mt-1 font-semibold text-[#0F3D39]">Escalating for approval...</p>
                  </div>
                </div>
              </div>

              <p className="text-sm text-[#4B5563]">
                Our AI negotiates pricing in real-time using live commodity data, factory constraints, and market comparables.
              </p>
            </Card>
          </motion.div>

          {/* Feature 3: Market Intelligence */}
          <motion.div variants={itemVariants}>
            <Card className="p-6 border border-[#E6E4D9] bg-white/40 backdrop-blur-sm h-full">
              <h3 className="text-lg font-semibold text-[#1A1A1A] mb-4">Market Intelligence</h3>
              
              {/* Mini UI: Market Snapshot */}
              <div className="space-y-3 mb-6">
                <div className="bg-[#FDFCF8] border border-[#E6E4D9] rounded-lg p-3">
                  <p className="text-xs font-medium text-[#4B5563] mb-2">Cotton Market (48h)</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-semibold text-[#0F3D39]">$92.45</span>
                    <span className="text-xs text-[#10B981] font-medium">+2.3%</span>
                  </div>
                  <p className="text-xs text-[#4B5563] mt-2">Impact on sourcing: ↑ Floor prices expect +3-5% increases</p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-white border border-[#E6E4D9] rounded-lg p-2">
                    <p className="text-xs text-[#4B5563]">Avg Lead Time</p>
                    <p className="font-semibold text-[#0F3D39]">23 days</p>
                  </div>
                  <div className="bg-white border border-[#E6E4D9] rounded-lg p-2">
                    <p className="text-xs text-[#4B5563]">Supplier Rating</p>
                    <p className="font-semibold text-[#0F3D39]">4.7/5.0</p>
                  </div>
                </div>
              </div>

              <p className="text-sm text-[#4B5563]">
                Real-time market data, commodity prices, and supply chain metrics in one dashboard.
              </p>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
