'use client'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { motion } from 'framer-motion'

export default function Help() {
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
              Help Center
            </h1>
            <p className="text-lg text-[#4B5563] max-w-2xl mx-auto">
              Get support and find solutions to your sourcing challenges.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-[#FDFCF8] to-white border border-[#E6E4D9] rounded-lg p-8"
            >
              <h3 className="text-2xl font-bold text-[#1A1A1A] mb-3">Getting Started</h3>
              <p className="text-[#4B5563] mb-4">
                Learn how to set up your account, add suppliers, and place your first order on SourceCentral.
              </p>
              <button className="text-[#0F3D39] font-semibold hover:text-[#0F3D39]/70">
                View Articles →
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="bg-gradient-to-br from-[#FDFCF8] to-white border border-[#E6E4D9] rounded-lg p-8"
            >
              <h3 className="text-2xl font-bold text-[#1A1A1A] mb-3">Sourcing Tips</h3>
              <p className="text-[#4B5563] mb-4">
                Best practices for finding suppliers, negotiating prices, and ensuring quality standards.
              </p>
              <button className="text-[#0F3D39] font-semibold hover:text-[#0F3D39]/70">
                View Articles →
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="bg-gradient-to-br from-[#FDFCF8] to-white border border-[#E6E4D9] rounded-lg p-8"
            >
              <h3 className="text-2xl font-bold text-[#1A1A1A] mb-3">Troubleshooting</h3>
              <p className="text-[#4B5563] mb-4">
                Solutions to common issues and problems you might encounter while using SourceCentral.
              </p>
              <button className="text-[#0F3D39] font-semibold hover:text-[#0F3D39]/70">
                View Articles →
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="bg-gradient-to-br from-[#FDFCF8] to-white border border-[#E6E4D9] rounded-lg p-8"
            >
              <h3 className="text-2xl font-bold text-[#1A1A1A] mb-3">Contact Support</h3>
              <p className="text-[#4B5563] mb-4">
                Can't find what you're looking for? Reach out to our support team for personalized help.
              </p>
              <button className="text-[#0F3D39] font-semibold hover:text-[#0F3D39]/70">
                Contact Us →
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
