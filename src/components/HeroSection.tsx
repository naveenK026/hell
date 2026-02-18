'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Search, BarChart3, Zap } from 'lucide-react'

/**
 * Hero section component
 * Displays the main value proposition with CTA buttons
 */
export function HeroSection() {
  return (
    <section className="w-full bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-20 sm:py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-blue-100 px-4 py-2 rounded-full">
            <span className="text-sm font-medium text-blue-900">AI-Powered Sourcing Platform</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            Intelligent Sourcing from India,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Made Simple
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            SourceCentral combines AI-powered market intelligence with verified Indian suppliers to help global buyers find the right products, compare tariffs, and negotiate deals—all in a natural conversation.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/signup?role=buyer">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8">
                <span>Start Sourcing Now</span>
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/signup?role=supplier">
              <Button size="lg" variant="outline" className="px-8">
                Become a Supplier
              </Button>
            </Link>
          </div>

          {/* Feature Pills */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 max-w-2xl mx-auto">
            <div className="flex items-center justify-center space-x-2 text-gray-700">
              <Search className="h-5 w-5 text-blue-600" />
              <span className="text-sm font-medium">Intelligent Search</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-gray-700">
              <BarChart3 className="h-5 w-5 text-blue-600" />
              <span className="text-sm font-medium">Market Data</span>
            </div>
            <div className="flex items-center justify-center space-x-2 text-gray-700">
              <Zap className="h-5 w-5 text-blue-600" />
              <span className="text-sm font-medium">AI Negotiation</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
