'use client'

import { Header } from '@/components/Header'
import { HeroSection } from '@/components/HeroSection'
import { FeaturesSection } from '@/components/FeaturesSection'
import { HowItWorksSection } from '@/components/HowItWorksSection'
import { ForSuppliersSection } from '@/components/ForSuppliersSection'
import { Footer } from '@/components/Footer'

/**
 * Landing page for SourceCentral
 * Showcases the platform's key features and value proposition
 */
export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <ForSuppliersSection />
      </main>
      <Footer />
    </div>
  )
}
