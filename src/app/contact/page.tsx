'use client'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { motion } from 'framer-motion'

export default function Contact() {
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
              Contact Us
            </h1>
            <p className="text-lg text-[#4B5563] max-w-2xl mx-auto">
              Have questions? We'd love to hear from you.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div>
              <label className="block text-sm font-semibold text-[#1A1A1A] mb-2">Name</label>
              <input
                type="text"
                className="w-full px-4 py-3 border border-[#E6E4D9] rounded-lg focus:outline-none focus:border-[#0F3D39]"
                placeholder="Your name"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#1A1A1A] mb-2">Email</label>
              <input
                type="email"
                className="w-full px-4 py-3 border border-[#E6E4D9] rounded-lg focus:outline-none focus:border-[#0F3D39]"
                placeholder="your@email.com"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#1A1A1A] mb-2">Message</label>
              <textarea
                rows={6}
                className="w-full px-4 py-3 border border-[#E6E4D9] rounded-lg focus:outline-none focus:border-[#0F3D39]"
                placeholder="Tell us what's on your mind..."
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#0F3D39] hover:bg-[#0F3D39]/90 text-white font-semibold py-3 rounded-lg transition-colors"
            >
              Send Message
            </button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="mt-16 grid md:grid-cols-3 gap-8"
          >
            <div className="text-center">
              <h3 className="font-bold text-[#1A1A1A] mb-2">Email</h3>
              <p className="text-[#4B5563]">contact@sourcecentral.com</p>
            </div>
            <div className="text-center">
              <h3 className="font-bold text-[#1A1A1A] mb-2">Phone</h3>
              <p className="text-[#4B5563]">+1 (555) 123-4567</p>
            </div>
            <div className="text-center">
              <h3 className="font-bold text-[#1A1A1A] mb-2">Location</h3>
              <p className="text-[#4B5563]">San Francisco, CA</p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
