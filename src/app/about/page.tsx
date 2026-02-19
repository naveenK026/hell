'use client'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { motion } from 'framer-motion'

export default function About() {
  return (
    <div className="w-full bg-gradient-to-br from-[#FDFCF8] via-[#F5E6D3] to-[#E6D4B8]">
      <Header />

      <section className="relative pt-20 pb-16 sm:pt-32 lg:pt-40 bg-gradient-to-b from-transparent via-[#FDE8D9]/30 to-[#D9E6F5]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl sm:text-6xl font-playfair font-bold text-[#1A1A1A] mb-4">
              About SourceCentral
            </h1>
            <p className="text-lg text-[#4B5563] max-w-2xl mx-auto">
              Transforming B2B sourcing from India with AI-powered intelligence.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-[#1A1A1A] mb-4">Our Mission</h2>
            <p className="text-lg text-[#4B5563]">
              To democratize global sourcing by providing intelligent, transparent, and commission-free access to verified Indian suppliers.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-[#1A1A1A] mb-4">What We Do</h2>
            <p className="text-lg text-[#4B5563]">
              SourceCentral is an AI-powered B2B sourcing platform that connects global buyers with verified Indian suppliers. We handle supplier verification, tariff analysis, and AI-led negotiation so you can focus on growing your business.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-[#1A1A1A] mb-4">Why We're Different</h2>
            <ul className="space-y-3 text-[#4B5563]">
              <li className="flex items-start gap-3">
                <span className="text-[#0F3D39] font-bold">✓</span>
                <span><strong>0% Commission:</strong> We make money when you do. No hidden markups.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#0F3D39] font-bold">✓</span>
                <span><strong>AI-Powered:</strong> Real-time tariff analysis, supplier verification, and negotiation.</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#0F3D39] font-bold">✓</span>
                <span><strong>Verified Suppliers:</strong> Every supplier is vetted for quality, reliability, and compliance.</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
