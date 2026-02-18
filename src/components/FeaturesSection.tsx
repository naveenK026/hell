'use client'

import { Card } from '@/components/ui/card'
import { Search, Zap, BarChart3, Shield, Users, Lightbulb } from 'lucide-react'

/**
 * Features section component
 * Showcases the key features of SourceCentral
 */
export function FeaturesSection() {
  const features = [
    {
      icon: Search,
      title: 'Intelligent Product Search',
      description:
        'Use natural language to search for products. Ask anything: "Find denim suppliers" or "Show me ceramic tile manufacturers in India".',
    },
    {
      icon: BarChart3,
      title: 'Real-Time Market Intelligence',
      description:
        'Get instant insights on market size, tariff comparisons (India vs China), raw materials, and top exporters/importers.',
    },
    {
      icon: Users,
      title: 'Verified Supplier Discovery',
      description:
        'Browse verified Indian manufacturers with ratings, certifications, and product portfolios. Request quotes with one click.',
    },
    {
      icon: Zap,
      title: 'AI-Powered Negotiations',
      description:
        'Let our AI agent handle the initial back-and-forth. Suppliers set rules, AI negotiates, you approve—or escalate to humans.',
    },
    {
      icon: Shield,
      title: 'Transparent Pricing',
      description:
        'See tiered pricing models. Understand that Qty 500-1000 units → Price range $10-$11. No hidden surprises.',
    },
    {
      icon: Lightbulb,
      title: 'Supplier Dashboard',
      description:
        'For suppliers: Configure negotiation rules, manage RFQs, and escalate promising deals to your sales team.',
    },
  ]

  return (
    <section id="features" className="w-full py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
            Powerful Features for Smart Sourcing
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Everything you need to find suppliers, compare markets, and negotiate deals—all in one platform.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon
            return (
              <Card
                key={index}
                className="p-6 hover:shadow-lg transition-shadow duration-300 border border-gray-200"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <IconComponent className="h-6 w-6 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
