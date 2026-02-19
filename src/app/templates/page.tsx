'use client'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { motion } from 'framer-motion'

export default function Templates() {
  const templates = [
    {
      title: 'Supplier Evaluation Form',
      description: 'Comprehensive template to evaluate and compare Indian suppliers before placing orders.',
    },
    {
      title: 'Price Negotiation Tracker',
      description: 'Track pricing negotiations with multiple suppliers and historical data for better decisions.',
    },
    {
      title: 'Quality Checklist',
      description: 'Detailed checklist for inspecting and verifying product quality from your suppliers.',
    },
    {
      title: 'Import Compliance Worksheet',
      description: 'Track tariffs, HS codes, and compliance requirements for your sourcing projects.',
    },
  ]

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
              Templates & Tools
            </h1>
            <p className="text-lg text-[#4B5563] max-w-2xl mx-auto">
              Free templates and tools to streamline your sourcing process.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {templates.map((template, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-gradient-to-br from-[#FDFCF8] to-white border border-[#E6E4D9] rounded-lg p-8 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-[#1A1A1A]">{template.title}</h3>
                  <div className="w-10 h-10 bg-[#E6E4D9] rounded-lg flex items-center justify-center">
                    <span className="text-[#0F3D39] font-bold">📄</span>
                  </div>
                </div>
                <p className="text-[#4B5563] mb-6">{template.description}</p>
                <button className="text-[#0F3D39] font-semibold hover:text-[#0F3D39]/70 transition-colors">
                  Download Template →
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
