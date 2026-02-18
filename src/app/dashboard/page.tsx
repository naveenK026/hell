'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Menu, LogOut, Search, Plus } from 'lucide-react'
import { motion } from 'framer-motion'

/**
 * Dashboard page for authenticated users
 * Serves as the main app interface after login
 */
export default function DashboardPage() {
  const [isOpen, setIsOpen] = useState(false)
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const [recentSearches, setRecentSearches] = useState([
    'Cotton Shirts',
    'Denim Jeans',
    'Ceramic Tiles'
  ])

  useEffect(() => {
    // Get user email from localStorage or session
    const email = localStorage.getItem('userEmail')
    setUserEmail(email)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('userEmail')
    localStorage.removeItem('userRole')
    window.location.href = '/'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FDFCF8] via-white to-[#F3F1E6]">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-[#0F3D39] to-[#4A6C6F] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">SC</span>
            </div>
            <span className="font-bold text-lg text-[#1A1A1A]">SourceCentral</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/dashboard" className="text-[#4B5563] hover:text-[#1A1A1A]">
              Dashboard
            </Link>
            <Link href="/chat" className="text-[#4B5563] hover:text-[#1A1A1A]">
              Sourcing Intelligence
            </Link>
            <Link href="#" className="text-[#4B5563] hover:text-[#1A1A1A]">
              RFQs
            </Link>
          </div>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:block text-sm text-[#4B5563]">{userEmail || 'User'}</div>
            <Button
              onClick={handleLogout}
              variant="outline"
              size="sm"
              className="border-[#0F3D39] text-[#0F3D39] hover:bg-[#0F3D39] hover:text-white"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>

            {/* Mobile Menu */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden border-t border-gray-200 bg-white"
          >
            <div className="px-4 py-4 space-y-3">
              <Link href="/dashboard" className="block text-[#4B5563] hover:text-[#1A1A1A]">
                Dashboard
              </Link>
              <Link href="/chat" className="block text-[#4B5563] hover:text-[#1A1A1A]">
                Sourcing Intelligence
              </Link>
              <Link href="#" className="block text-[#4B5563] hover:text-[#1A1A1A]">
                RFQs
              </Link>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-[#1A1A1A] mb-2">Welcome back!</h1>
          <p className="text-lg text-[#4B5563]">
            Ready to find your next supplier? Use SourceCentral's AI-powered search.
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <Link href="/chat">
            <div className="relative group cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-r from-[#0F3D39] to-[#4A6C6F] rounded-xl blur opacity-25 group-hover:opacity-75 transition duration-1000"></div>
              <div className="relative bg-white p-4 rounded-xl border border-gray-200 hover:border-[#0F3D39] transition-colors">
                <div className="flex items-center space-x-3">
                  <Search className="h-6 w-6 text-[#4A6C6F]" />
                  <span className="text-[#4B5563]">
                    Ask me anything about suppliers, products, or tariffs...
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </motion.div>

        {/* Recent Searches */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-[#1A1A1A] mb-6">Recent Searches</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentSearches.map((search, idx) => (
              <motion.button
                key={idx}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Link href="/chat">
                  <Card className="p-4 bg-white border border-gray-200 hover:border-[#0F3D39] hover:shadow-lg transition-all cursor-pointer h-full">
                    <p className="text-[#1A1A1A] font-semibold">{search}</p>
                    <p className="text-sm text-[#4B5563] mt-1">Click to search</p>
                  </Card>
                </Link>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-[#1A1A1A] mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* New RFQ */}
            <Link href="/chat">
              <Card className="p-6 bg-gradient-to-br from-[#0F3D39] to-[#4A6C6F] border-0 hover:shadow-lg transition-all cursor-pointer text-white">
                <Plus className="h-8 w-8 mb-3 text-[#10B981]" />
                <h3 className="text-xl font-bold mb-2">Start New Search</h3>
                <p className="text-white/80">Find suppliers and explore market opportunities</p>
              </Card>
            </Link>

            {/* View Suppliers */}
            <Card className="p-6 bg-gradient-to-br from-[#F3F1E6] to-[#FDFCF8] border border-gray-200 hover:shadow-lg transition-all cursor-pointer">
              <div className="h-8 w-8 mb-3 rounded-lg bg-[#0F3D39]/10 flex items-center justify-center">
                <span className="text-[#0F3D39] font-bold">✓</span>
              </div>
              <h3 className="text-xl font-bold text-[#1A1A1A] mb-2">Featured Suppliers</h3>
              <p className="text-[#4B5563]">Browse verified manufacturers from India</p>
            </Card>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {/* Stat Cards */}
          <Card className="p-6 bg-white border border-gray-200">
            <div className="text-4xl font-bold text-[#0F3D39] mb-2">2,000+</div>
            <p className="text-[#4B5563]">Verified Suppliers</p>
          </Card>
          <Card className="p-6 bg-white border border-gray-200">
            <div className="text-4xl font-bold text-[#0F3D39] mb-2">50+</div>
            <p className="text-[#4B5563]">Product Categories</p>
          </Card>
          <Card className="p-6 bg-white border border-gray-200">
            <div className="text-4xl font-bold text-[#0F3D39] mb-2">40%</div>
            <p className="text-[#4B5563]">Average Cost Savings</p>
          </Card>
        </motion.div>
      </main>
    </div>
  )
}
