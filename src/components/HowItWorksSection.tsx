'use client'

import { Card } from '@/components/ui/card'
import { Check } from 'lucide-react'

/**
 * How It Works section component
 * Explains the process for buyers
 */
export function HowItWorksSection() {
  const steps = [
    {
      number: '1',
      title: 'Ask in Natural Language',
      description: 'Type your sourcing request like you would in a chat: "I need 500 units of cotton shirts under $10 each"',
    },
    {
      number: '2',
      title: 'Get Market Intelligence',
      description:
        'Instantly see market data: size, tariffs, raw materials, top exporters. Understand the landscape before sourcing.',
    },
    {
      number: '3',
      title: 'Browse Verified Suppliers',
      description: 'See a curated list of Indian manufacturers matching your criteria. Check ratings, certifications, and past deals.',
    },
    {
      number: '4',
      title: 'Send RFQ & Negotiate',
      description:
        'Send a quote request. AI agent handles the negotiation based on supplier rules. You get instant counters or approvals.',
    },
    {
      number: '5',
      title: 'Connect & Close',
      description:
        'Once both sides agree, escalate to human contact. Close the deal with full transparency and confidence.',
    },
  ]

  return (
    <section id="how-it-works" className="w-full py-20 sm:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
            How SourceCentral Works
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Five simple steps from idea to deal closure
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-6">
          {steps.map((step, index) => (
            <Card key={index} className="p-6 border border-gray-200 hover:border-blue-200 transition-colors">
              <div className="flex gap-6">
                {/* Step Number */}
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 text-white font-bold text-lg">
                    {step.number}
                  </div>
                </div>

                {/* Step Content */}
                <div className="flex-1 pt-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>

                {/* Check Icon */}
                <div className="flex-shrink-0 pt-1">
                  <Check className="h-6 w-6 text-green-500" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
