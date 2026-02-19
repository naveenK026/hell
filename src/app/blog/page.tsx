'use client'

import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { motion } from 'framer-motion'

export default function Blog() {
  const articles = [
    {
      id: 1,
      title: 'Complete India Sourcing Guide 2026',
      category: 'Sourcing Guide',
      date: 'Feb 15, 2026',
      excerpt: 'Everything you need to know about sourcing from India - tariffs, regulations, and best practices.',
    },
    {
      id: 2,
      title: 'Understanding HS Codes for Better Sourcing',
      category: 'Technology',
      date: 'Feb 10, 2026',
      excerpt: 'Deep dive into HS codes and how they affect your sourcing strategy and pricing.',
    },
    {
      id: 3,
      title: 'Tariff Analysis: US-India Trade Routes',
      category: 'Trade & Compliance',
      date: 'Feb 5, 2026',
      excerpt: 'Latest tariff updates and how to optimize your sourcing routes for maximum savings.',
    },
    {
      id: 4,
      title: 'Factory Verification: What to Look For',
      category: 'Sourcing Guide',
      date: 'Jan 28, 2026',
      excerpt: 'How to verify Indian suppliers and ensure they meet your quality standards.',
    },
  ]

  return (
    <div className="w-full bg-gradient-to-br from-[#FDFCF8] via-[#F5E6D3] to-[#E6D4B8]">
      <Header />

      {/* Hero Section */}
      <section className="relative pt-20 pb-16 sm:pt-32 lg:pt-40 bg-gradient-to-b from-transparent via-[#FDE8D9]/30 to-[#D9E6F5]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl sm:text-6xl font-playfair font-bold text-[#1A1A1A] mb-4">
              Resources & Guides
            </h1>
            <p className="text-lg text-[#4B5563] max-w-2xl mx-auto">
              Learn everything about sourcing from India with our comprehensive guides and articles.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {articles.map((article, index) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-white border border-[#E6E4D9] rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs font-semibold text-[#0F3D39] bg-[#E6E4D9] px-3 py-1 rounded-full">
                    {article.category}
                  </span>
                  <span className="text-xs text-[#4B5563]">{article.date}</span>
                </div>
                <h3 className="text-xl font-bold text-[#1A1A1A] mb-3">{article.title}</h3>
                <p className="text-[#4B5563] mb-4">{article.excerpt}</p>
                <Link href={`/blog/${article.id}`} className="text-[#0F3D39] font-semibold hover:text-[#0F3D39]/70 transition-colors">
                  Read Article →
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
