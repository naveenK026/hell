'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Menu, X } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState } from 'react'

/**
 * Header component - Sticky navbar with Cohere aesthetic
 * Features: Serif/Sans split logo, backdrop blur, minimal design
 */
export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 z-50 backdrop-blur-md bg-[#FDFCF8]/80 border-b border-[#E6E4D9]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-0"
            >
              <span className="text-2xl font-playfair font-bold text-[#0F3D39]">Source</span>
              <span className="text-2xl font-inter font-semibold text-[#1A1A1A]">Central</span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="#intelligence" className="text-[#1A1A1A] hover:text-[#0F3D39] text-sm font-medium transition">
              Intelligence
            </Link>
            <Link href="#comparison" className="text-[#1A1A1A] hover:text-[#0F3D39] text-sm font-medium transition">
              Why Us
            </Link>
            <Link href="#pricing" className="text-[#1A1A1A] hover:text-[#0F3D39] text-sm font-medium transition">
              Pricing
            </Link>
            <Link href="#about" className="text-[#1A1A1A] hover:text-[#0F3D39] text-sm font-medium transition">
              About
            </Link>
          </nav>

          {/* Desktop CTA Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" className="text-[#1A1A1A] hover:text-[#0F3D39]">
                Sign In
              </Button>
            </Link>
            <Link href="/signup?role=buyer">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button className="bg-[#0F3D39] hover:bg-[#0F3D39]/90 text-white">
                  Start Free
                </Button>
              </motion.div>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
          >
            {isOpen ? (
              <X className="h-6 w-6 text-[#1A1A1A]" />
            ) : (
              <Menu className="h-6 w-6 text-[#1A1A1A]" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden pb-4 space-y-2"
          >
            <Link href="#intelligence" className="block px-4 py-2 text-[#1A1A1A] hover:bg-[#E6E4D9] rounded">
              Intelligence
            </Link>
            <Link href="#comparison" className="block px-4 py-2 text-[#1A1A1A] hover:bg-[#E6E4D9] rounded">
              Why Us
            </Link>
            <Link href="#pricing" className="block px-4 py-2 text-[#1A1A1A] hover:bg-[#E6E4D9] rounded">
              Pricing
            </Link>
            <Link href="#about" className="block px-4 py-2 text-[#1A1A1A] hover:bg-[#E6E4D9] rounded">
              About
            </Link>
            <div className="flex gap-2 px-4 pt-2">
              <Link href="/login" className="flex-1">
                <Button variant="outline" className="w-full">
                  Sign In
                </Button>
              </Link>
              <Link href="/signup?role=buyer" className="flex-1">
                <Button className="w-full bg-[#0F3D39] text-white">
                  Start Free
                </Button>
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </motion.header>
  )
}
