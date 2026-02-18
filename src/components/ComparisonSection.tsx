'use client'

import { motion } from 'framer-motion'
import { Check, X } from 'lucide-react'

/**
 * Why Intelligence Beats the Marketplace
 * 3-column comparison: Alibaba vs Traditional Agents vs SourceCentral
 */
export function ComparisonSection() {
  const features = [
    { name: 'Data Verification', alibaba: 'Manual', agents: 'Variable', sourcecentral: 'AI-Verified' },
    { name: 'Price Negotiation', alibaba: 'Manual haggle', agents: '20% markup', sourcecentral: 'AI-Led (0% fees)' },
    { name: 'Tariff Analysis', alibaba: 'Your problem', agents: 'Basic estimate', sourcecentral: 'Real-time HS codes' },
    { name: 'Supplier Vetting', alibaba: 'Unverified', agents: 'Limited network', sourcecentral: '2,000+ verified' },
    { name: 'Response Time', alibaba: '24-48h', agents: 'Slow', sourcecentral: 'Real-time' },
    { name: 'Sourcing Markup', alibaba: 'N/A', agents: '15-25%', sourcecentral: '0%' },
  ]

  return (
    <section id="comparison" className="py-24 bg-white border-t border-[#E6E4D9]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-playfair font-bold text-[#1A1A1A] mb-4">
            Why Intelligence Beats the Marketplace
          </h2>
          <p className="text-lg text-[#4B5563] max-w-2xl mx-auto">
            Stop playing sourcing roulette. See how SourceCentral compares to the alternatives.
          </p>
        </motion.div>

        {/* Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="overflow-x-auto"
        >
          <table className="w-full min-w-[800px]">
            <thead>
              <tr className="border-b border-[#E6E4D9]">
                <th className="text-left py-4 px-6 text-[#1A1A1A] font-semibold">Feature</th>
                <th className="text-center py-4 px-6">
                  <div className="text-lg font-playfair font-bold text-[#4B5563]">Alibaba</div>
                  <div className="text-xs text-[#4B5563] font-normal">Manual Search</div>
                </th>
                <th className="text-center py-4 px-6">
                  <div className="text-lg font-playfair font-bold text-[#4B5563]">Traditional Agents</div>
                  <div className="text-xs text-[#4B5563] font-normal">20% Commission</div>
                </th>
                <th className="text-center py-4 px-6 bg-[#0F3D39]/5">
                  <div className="text-lg font-playfair font-bold text-[#0F3D39]">SourceCentral</div>
                  <div className="text-xs text-[#0F3D39] font-normal">AI-Powered</div>
                </th>
              </tr>
            </thead>
            <tbody>
              {features.map((feature, idx) => (
                <motion.tr
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05, duration: 0.4 }}
                  className={`border-b border-[#E6E4D9] hover:bg-[#FDFCF8] transition-colors ${
                    idx % 2 === 0 ? '' : ''
                  }`}
                >
                  {/* Feature Name */}
                  <td className="py-4 px-6 text-[#1A1A1A] font-medium">{feature.name}</td>

                  {/* Alibaba */}
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <X className="h-4 w-4 text-[#4B5563] opacity-40" />
                      <span className="text-[#4B5563]">{feature.alibaba}</span>
                    </div>
                  </td>

                  {/* Traditional Agents */}
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <X className="h-4 w-4 text-[#4B5563] opacity-60" />
                      <span className="text-[#4B5563]">{feature.agents}</span>
                    </div>
                  </td>

                  {/* SourceCentral */}
                  <td className="py-4 px-6 text-center bg-[#0F3D39]/3">
                    <div className="flex items-center justify-center gap-2">
                      <Check className="h-4 w-4 text-[#0F3D39]" />
                      <span className="font-semibold text-[#0F3D39]">{feature.sourcecentral}</span>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Key Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 p-8 bg-gradient-to-r from-[#0F3D39]/5 to-[#4A6C6F]/5 border border-[#E6E4D9] rounded-xl"
        >
          <h3 className="text-xl font-playfair font-bold text-[#1A1A1A] mb-3">The Real Difference</h3>
          <ul className="space-y-2 text-[#4B5563]">
            <li className="flex items-start gap-3">
              <Check className="h-5 w-5 text-[#0F3D39] flex-shrink-0 mt-0.5" />
              <span><strong>Instant Verified Data:</strong> No more unverified suppliers. Our AI checks factory credentials, certifications, and pricing in real-time.</span>
            </li>
            <li className="flex items-start gap-3">
              <Check className="h-5 w-5 text-[#0F3D39] flex-shrink-0 mt-0.5" />
              <span><strong>AI-Led Negotiation:</strong> We handle pricing, based on live market data and your constraints. No hidden markups.</span>
            </li>
            <li className="flex items-start gap-3">
              <Check className="h-5 w-5 text-[#0F3D39] flex-shrink-0 mt-0.5" />
              <span><strong>0% Sourcing Markup:</strong> We make money when you do—real transparency, real partnership.</span>
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
