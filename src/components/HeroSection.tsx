'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowRight, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

/**
 * Enhanced Hero section component
 * Features animated chat demo and compelling value prop
 * Uses Nature-Tech Minimalist design (Cohere-inspired)
 */
export function HeroSection() {
  const [isAnimating, setIsAnimating] = useState(false)

  // Typing animation
  const [displayText, setDisplayText] = useState('')
  const fullText = 'Find verified cotton shirt manufacturers in Tiruppur'

  useEffect(() => {
    if (isAnimating) {
      let currentIndex = 0
      const interval = setInterval(() => {
        if (currentIndex <= fullText.length) {
          setDisplayText(fullText.slice(0, currentIndex))
          currentIndex++
        } else {
          clearInterval(interval)
        }
      }, 50)
      return () => clearInterval(interval)
    }
  }, [isAnimating, fullText])

  return (
    <section className="w-full bg-gradient-to-br from-[#FDFCF8] via-white to-[#F3F1E6] pt-20 pb-24 sm:pt-32 lg:pt-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text & CTA */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center space-x-2 bg-[#0F3D39]/5 px-4 py-2 rounded-full border border-[#0F3D39]/10"
            >
              <Sparkles className="h-4 w-4 text-[#0F3D39]" />
              <span className="text-sm font-medium text-[#0F3D39]">AI-Powered Sourcing</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="text-5xl sm:text-6xl lg:text-6xl font-bold leading-tight text-[#1A1A1A]"
            >
              Sourcing from India,{' '}
              <span className="bg-gradient-to-r from-[#0F3D39] to-[#4A6C6F] text-transparent bg-clip-text">
                Solved by Intelligence
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-xl text-[#4B5563] leading-relaxed max-w-2xl"
            >
              Stop searching through catalogs. Just ask. SourceCentral analyzes tariffs, validates suppliers, and negotiates deals—all in one chat interface.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-4"
            >
              <Link href="/signup?role=buyer">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button 
                    size="lg" 
                    className="bg-[#0F3D39] hover:bg-[#0F3D39]/90 text-white px-8 font-semibold"
                  >
                    <span>Start Sourcing Now</span>
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </motion.div>
              </Link>
              <Link href="/signup?role=supplier">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border border-[#0F3D39] text-[#0F3D39] hover:bg-[#F3F1E6] px-8 font-semibold"
                  >
                    Become a Supplier
                  </Button>
                </motion.div>
              </Link>
            </motion.div>

            {/* Social Proof */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="pt-4"
            >
              <p className="text-sm text-[#4B5563] font-medium mb-3">Trusted by forward-thinking brands</p>
              <div className="flex items-center gap-4">
                {['Logo 1', 'Logo 2', 'Logo 3'].map((_, i) => (
                  <div key={i} className="w-12 h-12 bg-[#F3F1E6] rounded-lg flex items-center justify-center">
                    <span className="text-[#4A6C6F] text-xs font-semibold">Brand</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right: Interactive Chat Demo */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Glassmorphism Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0F3D39]/5 to-[#4A6C6F]/5 rounded-2xl blur-3xl"></div>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="relative"
            >
              <Card className="p-6 bg-white/80 backdrop-blur-xl border border-white/40 shadow-2xl rounded-2xl overflow-hidden">
                {/* Chat Header */}
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-[#F3F1E6]">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-[#10B981] rounded-full animate-pulse"></div>
                    <span className="text-sm font-semibold text-[#1A1A1A]">SourceCentral AI</span>
                  </div>
                  <span className="text-xs text-[#4B5563]">Live Demo</span>
                </div>

                {/* Chat Messages */}
                <div className="space-y-4 mb-6 max-h-80 overflow-y-auto pr-2">
                  {/* User Message */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="flex justify-end"
                  >
                    <div className="bg-[#0F3D39] text-white rounded-2xl rounded-tr-none px-4 py-3 max-w-xs text-sm">
                      <p>{displayText}</p>
                      {isAnimating && <span className="animate-pulse">▋</span>}
                    </div>
                  </motion.div>

                  {/* AI Thinking */}
                  {isAnimating && displayText === fullText && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-start"
                    >
                      <div className="bg-[#F3F1E6] text-[#1A1A1A] rounded-2xl rounded-tl-none px-4 py-3 text-sm flex items-center space-x-2">
                        <div className="flex space-x-1">
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 0.6, repeat: Infinity }}
                            className="w-2 h-2 bg-[#4A6C6F] rounded-full"
                          ></motion.div>
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 0.6, repeat: Infinity, delay: 0.1 }}
                            className="w-2 h-2 bg-[#4A6C6F] rounded-full"
                          ></motion.div>
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                            className="w-2 h-2 bg-[#4A6C6F] rounded-full"
                          ></motion.div>
                        </div>
                        <span className="text-[#4B5563]">Analyzing market data...</span>
                      </div>
                    </motion.div>
                  )}

                  {/* AI Response - Supplier Card */}
                  {isAnimating && displayText === fullText && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.5 }}
                      className="flex justify-start"
                    >
                      <div className="bg-gradient-to-br from-[#0F3D39]/5 to-[#4A6C6F]/5 border border-[#0F3D39]/20 rounded-2xl rounded-tl-none p-4 max-w-sm text-sm">
                        <div className="space-y-2">
                          <div className="font-semibold text-[#1A1A1A]">✓ Found 12 suppliers</div>
                          <div className="text-[#4B5563] text-xs space-y-1">
                            <p>📍 Tiruppur, Tamil Nadu</p>
                            <p>💰 Price: $8-12/unit (vs $14 from China)</p>
                            <p>📊 Market: $23.5B | Rating: 4.7/5</p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Input Area */}
                <div className="border-t border-[#F3F1E6] pt-4">
                  <motion.button
                    onClick={() => setIsAnimating(!isAnimating)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-[#0F3D39] text-white rounded-lg py-3 text-sm font-semibold hover:bg-[#0F3D39]/90 transition-colors"
                  >
                    {isAnimating ? '↻ Replay' : '▶ See How It Works'}
                  </motion.button>
                </div>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
