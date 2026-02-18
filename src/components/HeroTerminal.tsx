'use client'

import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import Link from 'next/link'

/**
 * HeroTerminal - Glassmorphism chat interface with AI response
 * Demonstrates the SourceCentral intelligence concept
 */
export function HeroTerminal() {
  const [displayText, setDisplayText] = useState('')
  const [showResponse, setShowResponse] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)

  const fullPrompt = 'Find me sustainable leather suppliers in Kanpur and compare import duties for UK vs USA.'

  useEffect(() => {
    if (isAnimating) {
      let currentIndex = 0
      const interval = setInterval(() => {
        if (currentIndex <= fullPrompt.length) {
          setDisplayText(fullPrompt.slice(0, currentIndex))
          currentIndex++
        } else {
          clearInterval(interval)
          // Show response after typing completes
          setTimeout(() => setShowResponse(true), 500)
        }
      }, 30)
      return () => clearInterval(interval)
    }
  }, [isAnimating, fullPrompt])

  const handleReplay = () => {
    setDisplayText('')
    setShowResponse(false)
    setIsAnimating(!isAnimating)
  }

  return (
    <div className="relative">
      {/* Soft background blur */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0F3D39]/3 to-[#4A6C6F]/3 rounded-2xl blur-3xl" />

      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="relative"
      >
        <Card className="p-6 bg-white/40 backdrop-blur-xl border border-[#E6E4D9] shadow-lg rounded-2xl">
          {/* Terminal Header */}
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#E6E4D9]">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#10B981] rounded-full animate-pulse" />
              <span className="text-sm font-semibold text-[#1A1A1A]">SourceCentral Intelligence</span>
            </div>
            <span className="text-xs text-[#4B5563]">Live</span>
          </div>

          {/* Messages Container - Scrollable */}
          <div className="max-h-96 overflow-y-auto pr-2 space-y-4 mb-6 scrollbar-hide">
            {/* User Message */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex justify-end"
            >
              <div className="bg-[#0F3D39] text-white rounded-2xl rounded-tr-none px-4 py-3 max-w-sm text-sm">
                <p>{displayText}</p>
                {isAnimating && !showResponse && <span className="animate-pulse">▋</span>}
              </div>
            </motion.div>

            {/* AI Processing Indicator */}
            {isAnimating && displayText === fullPrompt && !showResponse && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-start"
              >
                <div className="bg-[#E6E4D9] text-[#1A1A1A] rounded-2xl rounded-tl-none px-4 py-3 text-sm flex items-center gap-2">
                  <div className="flex gap-1">
                    <motion.div
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 0.6, repeat: Infinity }}
                      className="w-2 h-2 bg-[#0F3D39] rounded-full"
                    />
                    <motion.div
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.1 }}
                      className="w-2 h-2 bg-[#0F3D39] rounded-full"
                    />
                    <motion.div
                      animate={{ scale: [1, 1.3, 1] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                      className="w-2 h-2 bg-[#0F3D39] rounded-full"
                    />
                  </div>
                  <span className="text-[#4B5563]">Analyzing tariffs & factories...</span>
                </div>
              </motion.div>
            )}

            {/* AI Response - Comparison Card */}
            {showResponse && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex justify-start"
              >
                <div className="bg-gradient-to-br from-[#0F3D39]/5 to-[#4A6C6F]/5 border border-[#E6E4D9] rounded-2xl rounded-tl-none p-4 max-w-lg text-sm">
                  {/* Factory Badges */}
                  <div className="mb-4">
                    <p className="font-semibold text-[#1A1A1A] mb-2">✓ Found 8 Verified Suppliers</p>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="bg-white/60 border border-[#E6E4D9] rounded-lg p-2">
                        <p className="text-xs font-medium text-[#0F3D39]">Kanpur Leather Co.</p>
                        <p className="text-xs text-[#4B5563]">4.8★ • ISO 9001</p>
                      </div>
                      <div className="bg-white/60 border border-[#E6E4D9] rounded-lg p-2">
                        <p className="text-xs font-medium text-[#0F3D39]">Premium Hides Ltd</p>
                        <p className="text-xs text-[#4B5563]">4.6★ • OEKO-TEX</p>
                      </div>
                    </div>
                  </div>

                  {/* Tariff Comparison Table */}
                  <div>
                    <p className="font-semibold text-[#1A1A1A] mb-2">Import Duty Comparison</p>
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="border-b border-[#E6E4D9]">
                          <th className="text-left py-1 text-[#4B5563]">Route</th>
                          <th className="text-right py-1 text-[#4B5563]">Duty</th>
                          <th className="text-right py-1 text-[#4B5563]">Total Cost</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-[#E6E4D9] bg-[#10B981]/5">
                          <td className="py-2 text-[#0F3D39] font-medium">India → UK</td>
                          <td className="text-right text-[#0F3D39] font-semibold">0% (FTA)</td>
                          <td className="text-right text-[#0F3D39] font-semibold">$4.20/unit</td>
                        </tr>
                        <tr>
                          <td className="py-2 text-[#4B5563]">India → USA</td>
                          <td className="text-right text-[#4B5563]">12% (MFN)</td>
                          <td className="text-right text-[#4B5563]">$4.68/unit</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {/* Negotiation Insight */}
                  <div className="mt-4 p-2 bg-[#0F3D39]/5 border border-[#0F3D39]/20 rounded-lg">
                    <p className="text-xs text-[#0F3D39] font-medium">💡 Negotiation Tip</p>
                    <p className="text-xs text-[#4B5563] mt-1">Current raw material costs favor a price floor of $3.85/unit for bulk orders. Escalating to suppliers for approval.</p>
                  </div>
                </div>
              </motion.div>
            )}
          </div>

          {/* Action Button */}
          <motion.button
            onClick={handleReplay}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-[#0F3D39] text-white rounded-lg py-3 text-sm font-semibold hover:bg-[#0F3D39]/90 transition-colors"
          >
            {isAnimating && !showResponse ? '⟳ Analyzing...' : showResponse ? '▶ Replay' : '▶ See Intelligence in Action'}
          </motion.button>
        </Card>
      </motion.div>
    </div>
  )
}
