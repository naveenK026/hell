'use client'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  const faqs = [
    {
      q: 'How does SourceCentral find verified suppliers?',
      a: 'We use AI-powered verification to analyze factory credentials, certifications, past orders, and market data. Every supplier on our platform is verified for quality and reliability.',
    },
    {
      q: 'What are HS codes and why do they matter?',
      a: 'HS codes are international product classification codes used for calculating tariffs. Our AI analyzes your products to identify the correct HS codes and optimize tariff savings.',
    },
    {
      q: 'How much can I save using SourceCentral?',
      a: 'Savings vary by product, but most buyers save 15-25% on sourcing costs through better negotiation, tariff optimization, and verified supplier networks.',
    },
    {
      q: 'Do you charge a sourcing commission?',
      a: 'No. Unlike traditional sourcing agents, we charge 0% markup on supplier prices. You see the same price the factory quotes.',
    },
    {
      q: 'How long does the sourcing process take?',
      a: 'From supplier matching to negotiation, most deals are finalized in 5-7 days. Our AI handles negotiations in real-time.',
    },
    {
      q: 'Can I source any product from India?',
      a: 'We support a wide range of products from textiles and electronics to machinery and chemicals. Check our supplier database or contact our team for specific products.',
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
              Frequently Asked Questions
            </h1>
            <p className="text-lg text-[#4B5563] max-w-2xl mx-auto">
              Find answers to common questions about SourceCentral and sourcing from India.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                className="border border-[#E6E4D9] rounded-lg overflow-hidden"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                  className="w-full flex items-center justify-between p-6 bg-[#FDFCF8] hover:bg-[#E6E4D9] transition-colors text-left"
                >
                  <h3 className="text-lg font-semibold text-[#1A1A1A]">{faq.q}</h3>
                  <ChevronDown
                    className={`w-5 h-5 text-[#0F3D39] transition-transform flex-shrink-0 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="px-6 py-4 bg-white border-t border-[#E6E4D9]"
                  >
                    <p className="text-[#4B5563]">{faq.a}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
