'use client'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { motion } from 'framer-motion'

export default function Careers() {
  const positions = [
    {
      title: 'Senior Full-Stack Engineer',
      department: 'Engineering',
      location: 'San Francisco, CA',
    },
    {
      title: 'Sourcing Specialist',
      department: 'Operations',
      location: 'Remote',
    },
    {
      title: 'AI/ML Engineer',
      department: 'Engineering',
      location: 'San Francisco, CA',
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
              Careers
            </h1>
            <p className="text-lg text-[#4B5563] max-w-2xl mx-auto">
              Join us in transforming global B2B sourcing.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="text-3xl font-bold text-[#1A1A1A] mb-4">Open Positions</h2>
            <div className="space-y-4">
              {positions.map((position, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="border border-[#E6E4D9] rounded-lg p-6 hover:shadow-lg transition-shadow"
                >
                  <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">{position.title}</h3>
                  <div className="flex flex-wrap gap-4 text-sm text-[#4B5563]">
                    <span>📍 {position.location}</span>
                    <span>🏢 {position.department}</span>
                  </div>
                  <button className="mt-4 text-[#0F3D39] font-semibold hover:text-[#0F3D39]/70">
                    Learn More →
                  </button>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="bg-gradient-to-r from-[#0F3D39]/5 to-[#4A6C6F]/5 border border-[#E6E4D9] rounded-lg p-8 text-center"
          >
            <h3 className="text-2xl font-bold text-[#1A1A1A] mb-3">Don't see what you're looking for?</h3>
            <p className="text-[#4B5563] mb-6">
              We're always looking for talented people to join our team. Send us your resume and tell us what you'd like to work on.
            </p>
            <button className="bg-[#0F3D39] hover:bg-[#0F3D39]/90 text-white font-semibold py-3 px-8 rounded-lg transition-colors">
              Send Your Resume
            </button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
