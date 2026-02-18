'use client'

import Link from 'next/link'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { TrendingUp, Settings, MessageSquare, BarChart3 } from 'lucide-react'

/**
 * For Suppliers section component
 * Showcases value proposition for Indian suppliers
 */
export function ForSuppliersSection() {
  const benefits = [
    {
      icon: TrendingUp,
      title: 'Access Global Buyers',
      description: 'Reach qualified international buyers without expensive marketing or trade shows.',
    },
    {
      icon: Settings,
      title: 'AI-Powered Rules Engine',
      description:
        'Set your pricing tiers and rules. Let AI handle negotiations. Only escalate deals you want to personally close.',
    },
    {
      icon: MessageSquare,
      title: 'Instant Buyer Interactions',
      description: 'Get RFQs instantly. AI negotiates fair terms. No more back-and-forth emails that take days.',
    },
    {
      icon: BarChart3,
      title: 'Deal Analytics',
      description: 'Track RFQs, conversion rates, and deal values. Understand your market opportunities.',
    },
  ]

  return (
    <section id="suppliers" className="w-full py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
                For Indian Suppliers
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Grow your export business by connecting with verified global buyers. Set your terms, let AI negotiate, and close deals on your own terms.
              </p>
            </div>

            {/* Benefits Grid */}
            <div className="space-y-4">
              {benefits.map((benefit, index) => {
                const IconComponent = benefit.icon
                return (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        <IconComponent className="h-5 w-5 text-green-600" />
                      </div>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">{benefit.title}</h3>
                      <p className="text-gray-600 text-sm">{benefit.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* CTA */}
            <Link href="/signup?role=supplier">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 w-full sm:w-auto">
                Register as Supplier
              </Button>
            </Link>
          </div>

          {/* Right: Visual Card */}
          <div className="hidden lg:block">
            <Card className="p-8 bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200">
              <div className="space-y-6">
                <div className="bg-white p-4 rounded-lg">
                  <p className="text-sm font-medium text-gray-600">Example Pricing Tier</p>
                  <div className="mt-3 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-semibold text-gray-900">Qty &lt; 500 units</span>
                      <span className="text-green-600 font-bold">$12/unit (Fixed)</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="font-semibold text-gray-900">Qty 500-1000 units</span>
                      <span className="text-green-600 font-bold">$10-$11 (Negotiable)</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="font-semibold text-gray-900">Qty &gt; 1000 units</span>
                      <span className="text-green-600 font-bold">Connect to Sales</span>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-gray-600 bg-white p-3 rounded-lg">
                  ✓ Your rules are applied automatically by our AI agent
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
