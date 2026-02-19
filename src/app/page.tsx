'use client'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { HeroTerminal } from '@/components/HeroTerminal'
import { IntelligenceFeatureGrid } from '@/components/IntelligenceFeatureGrid'
import { ComparisonSection } from '@/components/ComparisonSection'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import Link from 'next/link'

/**
 * Landing Page - New Cohere-inspired design
 * Hero with terminal interface, feature grid, comparison, CTA
 */
export default function Home() {
  return (
    <div className="w-full bg-gradient-to-br from-[#FDFCF8] via-[#F5E6D3] to-[#E6D4B8]">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-20 pb-24 sm:pt-32 lg:pt-40 bg-gradient-to-b from-transparent via-[#FDE8D9]/30 to-[#D9E6F5]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Headline & CTA */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              {/* Headline */}
              <h1 className="text-5xl sm:text-6xl lg:text-6xl font-bold leading-tight text-[#1A1A1A]">
                Sourcing from India,{' '}
                <span className="font-playfair font-bold bg-gradient-to-r from-[#0F3D39] to-[#4A6C6F] text-transparent bg-clip-text">
                  Solved by Intelligence
                </span>
              </h1>

              {/* Subheadline */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className="text-lg sm:text-xl text-[#4B5563] leading-relaxed max-w-2xl"
              >
                The Alibaba India never had. A generative platform that analyzes tariffs, verifies factories, and negotiates deals—so you don't have to.
              </motion.p>

              {/* USP Bullets */}
              <motion.ul
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="space-y-2 text-[#4B5563]"
              >
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-[#0F3D39] rounded-full" />
                  Instant verified supplier data, no manual search
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-[#0F3D39] rounded-full" />
                  Real-time tariff analysis and HS code optimization
                </li>
                <li className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-[#0F3D39] rounded-full" />
                  AI-led negotiation with 0% sourcing markup
                </li>
              </motion.ul>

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
                      Start Free, No Card
                    </Button>
                  </motion.div>
                </Link>
                <Link href="/signup?role=supplier">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border border-[#E6E4D9] text-[#1A1A1A] hover:bg-[#FDFCF8] px-8 font-semibold"
                  >
                    List Your Factory
                  </Button>
                </Link>
              </motion.div>

              {/* Social Proof */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="pt-4 text-sm text-[#4B5563]"
              >
                <p className="font-medium mb-3">Trusted by 500+ global brands</p>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 bg-[#E6E4D9] rounded-lg flex items-center justify-center"
                    >
                      <span className="text-[#4A6C6F] text-xs font-semibold">Logo</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>

            {/* Right: HeroTerminal */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <HeroTerminal />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Feature Grid Section */}
      <IntelligenceFeatureGrid />

      {/* Comparison Section */}
      <ComparisonSection />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#0F3D39] to-[#4A6C6F] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-playfair font-bold mb-4"
          >
            Ready to Source Smarter?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-lg text-white/80 mb-8 max-w-2xl mx-auto"
          >
            Join 500+ global buyers who are sourcing from India with AI-powered intelligence. Get started in minutes.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/signup?role=buyer">
              <Button
                size="lg"
                className="bg-white text-[#0F3D39] hover:bg-[#E6E4D9] font-semibold px-8"
              >
                Start Your First Sourcing
              </Button>
            </Link>
            <Link href="/signup?role=supplier">
              <Button
                size="lg"
                variant="outline"
                className="border border-[#0F3D39] text-[#0F3D39] hover:bg-[#0F3D39]/5 font-semibold px-8"
              >
                List Factory
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}
