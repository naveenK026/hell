'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { Menu } from 'lucide-react'
import { motion } from 'framer-motion'

/**
 * Header component for SourceCentral
 * Includes navigation links and auth buttons
 * Uses Nature-Tech Minimalist design (Cohere-inspired)
 */
export function Header() {
  return (
    <motion.header 
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full bg-white/80 backdrop-blur-md border-b border-gray-200/50 sticky top-0 z-50"
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-[#0F3D39] to-[#4A6C6F] rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">SC</span>
          </div>
          <div className="flex items-baseline space-x-0">
            <span className="font-serif font-bold text-lg text-[#1A1A1A]">Source</span>
            <span className="font-sans font-bold text-lg text-[#0F3D39]">Central</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          <Link href="#features" className="text-[#4B5563] hover:text-[#0F3D39] transition-colors font-medium">
            Features
          </Link>
          <Link href="#intelligence" className="text-[#4B5563] hover:text-[#0F3D39] transition-colors font-medium">
            Intelligence
          </Link>
          <Link href="#pricing" className="text-[#4B5563] hover:text-[#0F3D39] transition-colors font-medium">
            Pricing
          </Link>
          <Link href="#about" className="text-[#4B5563] hover:text-[#0F3D39] transition-colors font-medium">
            About
          </Link>
        </div>

        {/* Auth Buttons - Desktop */}
        <div className="hidden md:flex items-center space-x-3">
          <Link href="/login">
            <Button 
              variant="ghost" 
              className="text-[#4B5563] hover:text-[#0F3D39] hover:bg-[#F3F1E6]"
            >
              Login
            </Button>
          </Link>
          <Link href="/signup">
            <Button 
              className="bg-[#0F3D39] hover:bg-[#0F3D39]/90 text-white font-semibold"
            >
              Start Sourcing Free
            </Button>
          </Link>
        </div>

        {/* Mobile Menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild className="md:hidden">
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5 text-[#0F3D39]" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuItem asChild>
              <Link href="#features">Features</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="#intelligence">Intelligence</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="#pricing">Pricing</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="#about">About</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/login">Login</Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/signup">Sign Up</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </nav>
    </motion.header>
  )
}
